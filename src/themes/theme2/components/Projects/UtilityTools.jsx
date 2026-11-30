import React from 'react';
import portfolioData from '../../../../data/portfolio.json';
import { ExternalLink, Github, CheckCircle2, Zap, Database, BarChart3, ShieldCheck, Pin, Layers, FolderOpen } from 'lucide-react';
import './Projects.css';

// Static image import for instant pre-cached loading
import witscraperImg from '../../../../assets/utility-tools/witcraper.png';
import witpinImg from '../../../../assets/utility-tools/witpin.webp';

const utilityTools = Array.isArray(portfolioData.utilityTools)
  ? portfolioData.utilityTools
  : portfolioData.utilityTools
    ? [portfolioData.utilityTools]
    : [];

const activeTools = utilityTools.filter(
  (tool) => tool && tool.active !== false && tool.status !== 'off' && tool.status !== 'false'
);

const toolImageMap = {
  '/assets/utility-tools/witcraper.png': witscraperImg,
  '/assets/utility-tools/witpin.webp': witpinImg,
};

const featureIconMap = {
  Zap: Zap,
  Database: Database,
  BarChart3: BarChart3,
  ShieldCheck: ShieldCheck,
  Pin: Pin,
  Layers: Layers,
  FolderOpen: FolderOpen,
};

export default function UtilityTools() {
  if (activeTools.length === 0) {
    return null;
  }

  return (
    <section id="utility" className="theme2-section theme2-utility-section">
      <div className="theme2-container">
        <div className="theme2-utility-list">
          {activeTools.map((tool) => {
            const techList = tool.tech ? tool.tech.split(',').map((tag) => tag.trim()) : [];

            return (
              <article className="theme2-utility-card-box" key={tool.title}>
                <div className="theme2-utility-grid">
                  <div className="theme2-utility-content">
                    <span className="theme2-utility-eyebrow">
                      {tool.category || 'CHROME EXTENSION'}
                    </span>

                    <h2 className="theme2-section-title">{tool.title}</h2>
                    {tool.subtitle && <h3 className="theme2-utility-subtitle">{tool.subtitle}</h3>}

                    {tool.points?.length > 0 && (
                      <div className="theme2-utility-points">
                        {tool.points.map((point, idx) => (
                          <div key={idx} className="theme2-utility-point">
                            <CheckCircle2 size={16} className="theme2-point-icon" />
                            <span>{point}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {tool.features?.length > 0 && (
                      <div className="theme2-utility-features">
                        {tool.features.map((feature, idx) => {
                          const IconComp = featureIconMap[feature.icon] || Zap;
                          return (
                            <div key={idx} className="theme2-utility-feature-badge">
                              <IconComp size={14} className="theme2-feature-icon" />
                              <span>{feature.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {techList.length > 0 && (
                      <div className="theme2-project-tags" style={{ marginBottom: '24px' }}>
                        {techList.map((tag, idx) => (
                          <span key={idx} className="theme2-project-tag">{tag}</span>
                        ))}
                      </div>
                    )}

                    <div className="theme2-utility-actions">
                      {tool.live && (
                        <a
                          href={tool.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="theme2-btn theme2-btn-primary"
                        >
                          LIVE DEMO <ExternalLink size={16} />
                        </a>
                      )}
                      {tool.github && (
                        <a
                          href={tool.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="theme2-btn theme2-btn-secondary"
                        >
                          GITHUB REPO <Github size={16} />
                        </a>
                      )}
                    </div>
                  </div>

                  {tool.img && (
                    <div className="theme2-utility-preview">
                      <img
                        src={toolImageMap[tool.img] || tool.img}
                        alt={tool.title}
                        className="theme2-utility-img"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
