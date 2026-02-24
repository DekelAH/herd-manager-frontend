import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../utils/translations';
import { getSheep, calculateAge } from '../services/sheep.service';
import { getBreedingStats } from '../services/matching.service';
import { showErrorMsg } from '../services/event-bus.service';
import { GiSheep } from 'react-icons/gi';
import { FaCheckCircle, FaBaby } from 'react-icons/fa';
import { IoMdMale, IoMdFemale } from 'react-icons/io';
import { MdWarning } from 'react-icons/md';
import '../assets/style/Statistics.css';

export function Home() {
  const { language } = useLanguage();
  const [sheep, setSheep] = useState([]);
  const [stats, setStats] = useState(null);
  const [breedingStats, setBreedingStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const sheepData = await getSheep();
      setSheep(sheepData);
      
      const breeding = await getBreedingStats();
      setBreedingStats(breeding);
      
      // Calculate statistics
      const stats = calculateStats(sheepData);
      setStats(stats);
    } catch (error) {
      showErrorMsg(t('dashboard.failedToLoad', language));
    } finally {
      setIsLoading(false);
    }
  }

  function calculateStats(sheepData) {
    const males = sheepData.filter(s => s.gender === 'male').length;
    const females = sheepData.filter(s => s.gender === 'female').length;
    
    const healthy = sheepData.filter(s => s.healthStatus === 'healthy').length;
    const needsAttention = sheepData.filter(s => s.healthStatus === 'needs attention').length;
    
    const today = new Date();
    const lambs = sheepData.filter(s => {
      const ageInMonths = (today - new Date(s.birthDate)) / (1000 * 60 * 60 * 24 * 30);
      return ageInMonths < 12;
    }).length;
    
    // Get recent additions (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentSheep = sheepData
      .filter(s => new Date(s.birthDate) >= thirtyDaysAgo)
      .sort((a, b) => new Date(b.birthDate) - new Date(a.birthDate))
      .slice(0, 5);
    
    // Count breeds
    const breeds = {};
    sheepData.forEach(s => {
      breeds[s.breed] = (breeds[s.breed] || 0) + 1;
    });
    
    // Count fertility ratings
    const fertilityAA = sheepData.filter(s => s.fertility === 'AA').length;
    const fertilityBPlus = sheepData.filter(s => s.fertility === 'B+').length;
    const fertilityBB = sheepData.filter(s => s.fertility === 'BB').length;
    
    // Get sheep needing attention
    const needsAttentionSheep = sheepData.filter(s => s.healthStatus === 'needs attention');
    
    // Pregnancy tracking
    const pregnant = sheepData.filter(s => s.isPregnant).length;
    const dueSoon = sheepData.filter(s => {
      if (!s.isPregnant || !s.pregnancyStartDate) return false;
      const diffDays = (today - new Date(s.pregnancyStartDate)) / (1000 * 60 * 60 * 24);
      return diffDays >= 140; // 20+ weeks (140+ days) - due within 1 week
    }).length;
    
    return {
      total: sheepData.length,
      males,
      females,
      healthy,
      needsAttention,
      lambs,
      adults: sheepData.length - lambs,
      recentSheep,
      breeds,
      fertilityAA,
      fertilityBPlus,
      fertilityBB,
      pregnant,
      dueSoon,
      needsAttentionSheep
    };
  }

  if (isLoading) {
    return (
      <div className="loading-state">
        <p>{t('dashboard.loadingStatistics', language)}</p>
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="statistics-page">
      <h1>{t('dashboard.title', language)}</h1>
      <p className="page-subtitle">{t('dashboard.subtitle', language)}</p>

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon"><GiSheep /></div>
          <div className="stat-content">
            <h3>{t('dashboard.totalSheep', language)}</h3>
            <p className="stat-number">{stats.total}</p>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon"><FaCheckCircle /></div>
          <div className="stat-content">
            <h3>{t('dashboard.healthy', language)}</h3>
            <p className="stat-number">{stats.healthy}</p>
            <span className="stat-detail">{((stats.healthy / stats.total) * 100).toFixed(0)}% {t('dashboard.ofHerd', language)}</span>
          </div>
        </div>

        <div className="stat-card male">
          <div className="stat-icon"><IoMdMale /></div>
          <div className="stat-content">
            <h3>{t('dashboard.males', language)}</h3>
            <p className="stat-number">{stats.males}</p>
          </div>
        </div>

        <div className="stat-card female">
          <div className="stat-icon"><IoMdFemale /></div>
          <div className="stat-content">
            <h3>{t('dashboard.females', language)}</h3>
            <p className="stat-number">{stats.females}</p>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon"><MdWarning /></div>
          <div className="stat-content">
            <h3>{t('dashboard.needsAttention', language)}</h3>
            <p className="stat-number">{stats.needsAttention}</p>
          </div>
        </div>

        <div className="stat-card accent">
          <div className="stat-icon"><FaBaby /></div>
          <div className="stat-content">
            <h3>{t('dashboard.lambs', language)}</h3>
            <p className="stat-number">{stats.lambs}</p>
            <span className="stat-detail">{t('dashboard.underOneYear', language)}</span>
          </div>
        </div>
      </div>

      <div className="fertility-section">
        <h2>{t('dashboard.geneticsRatings', language)}</h2>
        <p className="section-subtitle">{t('dashboard.ratingsExplanation', language)}</p>
        <div className="fertility-stats">
          <div className="fertility-card bb">
            <div className="fertility-badge">BB</div>
            <div className="fertility-content">
              <p className="fertility-count">{stats.fertilityBB}</p>
              <p className="fertility-label">{t('dashboard.bestQuality', language)}</p>
              <p className="fertility-percent">{((stats.fertilityBB / stats.total) * 100).toFixed(1)}%</p>
            </div>
          </div>
          <div className="fertility-card bplus">
            <div className="fertility-badge">B+</div>
            <div className="fertility-content">
              <p className="fertility-count">{stats.fertilityBPlus}</p>
              <p className="fertility-label">{t('dashboard.goodQuality', language)}</p>
              <p className="fertility-percent">{((stats.fertilityBPlus / stats.total) * 100).toFixed(1)}%</p>
            </div>
          </div>
          <div className="fertility-card aa">
            <div className="fertility-badge">AA</div>
            <div className="fertility-content">
              <p className="fertility-count">{stats.fertilityAA}</p>
              <p className="fertility-label">{t('dashboard.standardQuality', language)}</p>
              <p className="fertility-percent">{((stats.fertilityAA / stats.total) * 100).toFixed(1)}%</p>
            </div>
          </div>
        </div>
      </div>

      {stats.needsAttentionSheep.length > 0 && (
        <div className="health-alerts-section">
          <h2><MdWarning style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} /> {t('dashboard.healthAlerts', language)}</h2>
          <p className="section-subtitle">{t('dashboard.sheepNeedAttention', language)}</p>
          <div className="health-alerts-list">
            {stats.needsAttentionSheep.map(s => (
              <Link to={`/sheep/${s.id}`} key={s.id} className="health-alert-item">
                <div className="alert-header">
                  <span className="alert-name">{s.tagNumber}</span>
                  <span className="alert-tag">#{s.tagNumber}</span>
                </div>
                <p className="alert-notes">{s.notes || t('dashboard.noDetails', language)}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {breedingStats && (
        <div className="breeding-section">
          <h2>{t('dashboard.breedingOverview', language)}</h2>
          <div className="breeding-stats">
            <div className="breeding-stat">
              <span className="label">{t('dashboard.readyToBreedMales', language)}</span>
              <span className="value">{breedingStats.breedingAgeMales}</span>
            </div>
            <div className="breeding-stat">
              <span className="label">{t('dashboard.readyToBreedFemales', language)}</span>
              <span className="value">{breedingStats.breedingAgeFemales}</span>
            </div>
            <div className="breeding-stat highlight">
              <span className="label">{t('dashboard.expectedLambsThisYear', language)}</span>
              <span className="value growth">{breedingStats.growthPotential} {t('dashboard.lambs', language)}</span>
              <span className="stat-hint">{t('dashboard.basedOnBreedingAge', language)}</span>
            </div>
            <div className="breeding-stat">
              <span className="label">{t('dashboard.currentlyPregnant', language)}</span>
              <span className="value">{stats.pregnant} {t('dashboard.ewes', language)}</span>
            </div>
            {stats.dueSoon > 0 && (
              <div className="breeding-stat">
                <span className="label"><MdWarning style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} /> {t('dashboard.dueWithinWeek', language)}</span>
                <span className="value warning">{stats.dueSoon} {t('dashboard.ewes', language)}</span>
              </div>
            )}
          </div>
          <Link to="/matching" className="btn-primary">{t('dashboard.findBreedingMatches', language)}</Link>
        </div>
      )}

      <div className="breeds-section">
        <h2>{t('dashboard.breedDistribution', language)}</h2>
        <div className="breeds-list">
          {Object.entries(stats.breeds).map(([breed, count]) => (
            <div key={breed} className="breed-item">
              <span className="breed-name">{breed}</span>
              <span className="breed-count">{count} {t('dashboard.sheep', language)}</span>
              <div className="breed-bar">
                <div 
                  className="breed-bar-fill" 
                  style={{ width: `${(count / stats.total) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {stats.recentSheep.length > 0 && (
        <div className="recent-section">
          <h2>{t('dashboard.recentAdditions', language)}</h2>
          <div className="recent-list">
            {stats.recentSheep.map(s => (
              <Link to={`/sheep/${s.id}`} key={s.id} className="recent-item">
                <div className="recent-info">
                  <span className="recent-name">{s.tagNumber}</span>
                  <span className="recent-tag">{s.tagNumber}</span>
                </div>
                <span className="recent-age">{calculateAge(s.birthDate)}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="quick-actions">
        <Link to="/sheep" className="action-btn">
          {t('dashboard.viewAllSheep', language)}
        </Link>
        <Link to="/matching" className="action-btn">
          {t('dashboard.findMatches', language)}
        </Link>
      </div>
    </div>
  );
}