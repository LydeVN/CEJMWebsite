import { useState } from 'react';
import {
  Target, TrendingUp, Shield, Package, Building2,
  ChevronDown, ChevronUp, BarChart3, AlertTriangle,
  CheckCircle2, DollarSign, Users, Globe, Scale
} from 'lucide-react';

type Section = 'overview' | 'pestel' | 'porter' | 'strategy' | 'structure';

function App() {
  const [activeSection, setActiveSection] = useState<Section>('overview');
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">AERION</h1>
                <p className="text-sm text-slate-600">AI-Powered Drone Technology</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">Strategic Analysis 2025</span>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview', icon: Building2 },
              { id: 'pestel', label: 'PESTEL Analysis', icon: Globe },
              { id: 'porter', label: 'Porter\'s Five Forces', icon: BarChart3 },
              { id: 'strategy', label: 'Strategic Recommendations', icon: TrendingUp },
              { id: 'structure', label: 'Business Structure', icon: Scale }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveSection(id as Section)}
                className={`flex items-center gap-2 px-4 py-3 font-medium transition-all border-b-2 whitespace-nowrap ${
                  activeSection === id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeSection === 'overview' && <OverviewSection />}
        {activeSection === 'pestel' && <PestelSection expandedItems={expandedItems} toggleItem={toggleItem} />}
        {activeSection === 'porter' && <PorterSection />}
        {activeSection === 'strategy' && <StrategySection />}
        {activeSection === 'structure' && <StructureSection />}
      </main>
    </div>
  );
}

function OverviewSection() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Company Overview</h2>
        <p className="text-lg text-slate-700 mb-6">
          AERION is a high-tech company specializing in AI-integrated drone technology, developing advanced autonomous systems for multiple high-growth sectors.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 border border-blue-100">
            <Package className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-slate-900 mb-2">Delivery Solutions</h3>
            <p className="text-sm text-slate-600">Last-mile delivery optimization with autonomous drone networks</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border border-green-100">
            <Shield className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="font-semibold text-slate-900 mb-2">Security Applications</h3>
            <p className="text-sm text-slate-600">AI-powered surveillance and perimeter monitoring systems</p>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-lg p-6 border border-slate-200">
            <Target className="w-8 h-8 text-slate-700 mb-3" />
            <h3 className="font-semibold text-slate-900 mb-2">Defense Integration</h3>
            <p className="text-sm text-slate-600">Military-grade autonomous systems for tactical operations</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Market Opportunity</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-slate-700">Global drone market projected to reach $58.4B by 2026</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-slate-700">AI integration driving 23.8% CAGR in autonomous systems</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-slate-700">Regulatory frameworks maturing across key markets</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Core Differentiators</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 bg-blue-100 rounded flex items-center justify-center mt-0.5 flex-shrink-0">
                <span className="text-blue-600 font-bold text-xs">1</span>
              </div>
              <span className="text-slate-700">Advanced AI decision-making algorithms</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 bg-blue-100 rounded flex items-center justify-center mt-0.5 flex-shrink-0">
                <span className="text-blue-600 font-bold text-xs">2</span>
              </div>
              <span className="text-slate-700">Multi-sector adaptability and scalability</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 bg-blue-100 rounded flex items-center justify-center mt-0.5 flex-shrink-0">
                <span className="text-blue-600 font-bold text-xs">3</span>
              </div>
              <span className="text-slate-700">Proprietary safety and compliance protocols</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function PestelSection({ expandedItems, toggleItem }: { expandedItems: Record<string, boolean>, toggleItem: (id: string) => void }) {
  const pestelFactors = [
    {
      id: 'political',
      title: 'Political Factors',
      color: 'blue',
      rating: 'Medium Risk',
      factors: [
        { type: 'Opportunity', text: 'Government investment in defense modernization programs', impact: 'High' },
        { type: 'Opportunity', text: 'Public-private partnerships for smart city initiatives', impact: 'Medium' },
        { type: 'Threat', text: 'Export controls on dual-use drone technology', impact: 'High' },
        { type: 'Threat', text: 'Geopolitical tensions affecting international sales', impact: 'Medium' }
      ],
      recommendations: [
        'Establish government relations team for defense contracting',
        'Pursue NATO and EU defense innovation grants',
        'Develop separate product lines for civilian vs. defense markets',
        'Engage with trade associations to influence favorable regulations'
      ]
    },
    {
      id: 'economic',
      title: 'Economic Factors',
      color: 'green',
      rating: 'High Opportunity',
      factors: [
        { type: 'Opportunity', text: 'Rising labor costs driving automation adoption', impact: 'High' },
        { type: 'Opportunity', text: 'Venture capital interest in AI and robotics (€45B in 2024)', impact: 'High' },
        { type: 'Opportunity', text: 'Cost reduction in sensor and battery technology', impact: 'Medium' },
        { type: 'Threat', text: 'Economic uncertainty affecting enterprise capital expenditure', impact: 'Medium' },
        { type: 'Threat', text: 'Currency fluctuations in international operations', impact: 'Low' }
      ],
      recommendations: [
        'Develop ROI calculators demonstrating 3-year payback periods',
        'Offer drone-as-a-service (DaaS) models to reduce upfront costs',
        'Target Series A funding of €3-5M within 18 months',
        'Establish strategic partnerships with component suppliers for cost optimization'
      ]
    },
    {
      id: 'social',
      title: 'Social Factors',
      color: 'purple',
      rating: 'Medium Risk',
      factors: [
        { type: 'Opportunity', text: 'Growing acceptance of delivery drones in urban areas', impact: 'Medium' },
        { type: 'Opportunity', text: 'Demand for contactless delivery solutions post-pandemic', impact: 'High' },
        { type: 'Threat', text: 'Privacy concerns regarding surveillance capabilities', impact: 'High' },
        { type: 'Threat', text: 'Public safety fears about autonomous systems', impact: 'Medium' },
        { type: 'Threat', text: 'Job displacement concerns in logistics sector', impact: 'Low' }
      ],
      recommendations: [
        'Implement privacy-by-design principles with data anonymization',
        'Launch public education campaigns on safety features',
        'Partner with delivery companies emphasizing job augmentation, not replacement',
        'Obtain third-party safety certifications for consumer confidence'
      ]
    },
    {
      id: 'technological',
      title: 'Technological Factors',
      color: 'cyan',
      rating: 'High Opportunity',
      factors: [
        { type: 'Opportunity', text: '5G networks enabling real-time drone fleet management', impact: 'High' },
        { type: 'Opportunity', text: 'Advancements in edge AI processing reducing latency', impact: 'High' },
        { type: 'Opportunity', text: 'Improved battery technology extending flight range to 100km+', impact: 'Medium' },
        { type: 'Threat', text: 'Rapid technological obsolescence requiring continuous R&D', impact: 'High' },
        { type: 'Threat', text: 'Cybersecurity vulnerabilities in connected systems', impact: 'High' }
      ],
      recommendations: [
        'Allocate 18-22% of revenue to R&D annually',
        'Develop modular hardware architecture for easy upgrades',
        'Implement military-grade encryption and secure communication protocols',
        'Partner with telecom providers for 5G integration pilots',
        'Establish bug bounty program for security vulnerability detection'
      ]
    },
    {
      id: 'environmental',
      title: 'Environmental Factors',
      color: 'emerald',
      rating: 'High Opportunity',
      factors: [
        { type: 'Opportunity', text: 'Corporate sustainability mandates driving green logistics', impact: 'High' },
        { type: 'Opportunity', text: 'Electric drones offering 90% emission reduction vs. vehicles', impact: 'High' },
        { type: 'Opportunity', text: 'EU Green Deal funding for clean technology', impact: 'Medium' },
        { type: 'Threat', text: 'Battery disposal and recycling requirements', impact: 'Low' },
        { type: 'Threat', text: 'Noise pollution regulations in urban areas', impact: 'Medium' }
      ],
      recommendations: [
        'Emphasize carbon footprint reduction in marketing (up to 95% vs. delivery vans)',
        'Develop battery recycling program with certified partners',
        'Invest in quiet propeller technology for urban operations',
        'Pursue B-Corp certification for ESG credibility',
        'Apply for EU Innovation Fund grants for green technology'
      ]
    },
    {
      id: 'legal',
      title: 'Legal Factors',
      color: 'red',
      rating: 'High Risk',
      factors: [
        { type: 'Opportunity', text: 'EU Drone Regulation (2024) creating standardized framework', impact: 'High' },
        { type: 'Opportunity', text: 'Beyond Visual Line of Sight (BVLOS) approvals expanding', impact: 'Medium' },
        { type: 'Threat', text: 'Strict liability frameworks for autonomous system failures', impact: 'High' },
        { type: 'Threat', text: 'GDPR compliance for data collection and processing', impact: 'High' },
        { type: 'Threat', text: 'Airspace restrictions and no-fly zones', impact: 'Medium' }
      ],
      recommendations: [
        'Hire regulatory compliance specialist with EASA experience',
        'Obtain comprehensive liability insurance (€5-10M coverage)',
        'Implement GDPR-compliant data architecture from day one',
        'Pursue early BVLOS certifications in pilot markets',
        'Develop geofencing technology for automated airspace compliance',
        'Establish legal reserve fund (€15,000 in year 1)'
      ]
    }
  ];

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">PESTEL Analysis</h2>
        <p className="text-slate-600">Comprehensive assessment of macro-environmental factors affecting AERION's strategic position</p>
      </div>

      {pestelFactors.map((factor) => (
        <div key={factor.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <button
            onClick={() => toggleItem(factor.id)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 bg-${factor.color}-100 rounded-lg flex items-center justify-center`}>
                <Globe className={`w-6 h-6 text-${factor.color}-600`} />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-bold text-slate-900">{factor.title}</h3>
                <span className={`text-sm font-medium ${
                  factor.rating.includes('Opportunity') ? 'text-green-600' :
                  factor.rating.includes('High Risk') ? 'text-red-600' : 'text-yellow-600'
                }`}>{factor.rating}</span>
              </div>
            </div>
            {expandedItems[factor.id] ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
          </button>

          {expandedItems[factor.id] && (
            <div className="px-6 pb-6 space-y-6 border-t border-slate-100">
              <div className="pt-6">
                <h4 className="font-semibold text-slate-900 mb-3">Key Factors</h4>
                <div className="space-y-2">
                  {factor.factors.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                      {item.type === 'Opportunity' ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="text-slate-700">{item.text}</p>
                        <span className={`text-xs font-medium ${
                          item.impact === 'High' ? 'text-red-600' :
                          item.impact === 'Medium' ? 'text-yellow-600' : 'text-green-600'
                        }`}>Impact: {item.impact}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 mb-3">Actionable Recommendations</h4>
                <ul className="space-y-2">
                  {factor.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                        <span className="text-blue-600 font-bold text-xs">{idx + 1}</span>
                      </div>
                      <span className="text-slate-700">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function PorterSection() {
  const forces = [
    {
      title: 'Competitive Rivalry',
      rating: 'High',
      color: 'red',
      score: 8,
      analysis: 'The AI-drone market is intensely competitive with established players (DJI, Skydio, Parrot) and well-funded startups competing across segments.',
      factors: [
        'DJI controls 70%+ of commercial drone market with aggressive pricing',
        'Skydio leads in autonomous AI with $340M+ funding',
        'Defense contractors (Lockheed, Northrop) entering commercial space',
        'Low product differentiation in basic drone hardware',
        'High customer switching costs once integrated into operations'
      ],
      implications: [
        'Must differentiate through superior AI algorithms, not hardware',
        'Focus on niche vertical integration rather than broad market',
        'Build strong customer lock-in through proprietary software platforms'
      ]
    },
    {
      title: 'Threat of New Entrants',
      rating: 'Medium',
      color: 'yellow',
      score: 6,
      analysis: 'Moderate barriers exist due to regulatory requirements and technical complexity, but deep-pocketed tech companies could enter quickly.',
      factors: [
        'High capital requirements for R&D and certification (€2-5M minimum)',
        'Complex regulatory approval process (12-24 months for certifications)',
        'Strong network effects in defense contracts favor incumbents',
        'Open-source flight control software lowers technical barriers',
        'Big Tech (Amazon, Google, Apple) could leverage existing resources'
      ],
      implications: [
        'Build strong IP portfolio with 5-8 patents in first 2 years',
        'Secure exclusive partnerships with key customers early',
        'Establish regulatory expertise as competitive moat'
      ]
    },
    {
      title: 'Bargaining Power of Suppliers',
      rating: 'Medium',
      color: 'yellow',
      score: 5,
      analysis: 'Component suppliers have moderate power due to specialization, but multiple sourcing options exist for most components.',
      factors: [
        'Limited suppliers for specialized sensors (LiDAR, thermal)',
        'Nvidia dominates AI chip market with CUDA ecosystem',
        'Battery technology concentrated among few manufacturers',
        'Commoditization of motors, propellers, and frames',
        'Long lead times (3-6 months) for custom components'
      ],
      implications: [
        'Diversify supplier base with dual sourcing strategy',
        'Consider vertical integration for critical AI processing units',
        'Negotiate volume discounts with 12-month forward contracts'
      ]
    },
    {
      title: 'Bargaining Power of Buyers',
      rating: 'Medium-High',
      color: 'orange',
      score: 7,
      analysis: 'Enterprise and government buyers have significant power due to large order volumes and price sensitivity, especially in early market stages.',
      factors: [
        'Defense contracts involve lengthy RFP processes with price focus',
        'Delivery companies can negotiate volume discounts',
        'Low switching costs for buyers before full integration',
        'Buyers increasingly informed about competitive alternatives',
        'Economic pressure driving procurement budget scrutiny'
      ],
      implications: [
        'Emphasize total cost of ownership (TCO) over unit price',
        'Create switching costs through proprietary software integration',
        'Offer tiered pricing with performance-based contracts'
      ]
    },
    {
      title: 'Threat of Substitutes',
      rating: 'Medium',
      color: 'yellow',
      score: 5,
      analysis: 'Alternative technologies exist but drones offer unique advantages in specific use cases, limiting substitution threat in core segments.',
      factors: [
        'Ground-based robots for indoor delivery and security',
        'Traditional delivery vehicles with optimized routing',
        'Fixed surveillance cameras with AI analytics',
        'Satellite imagery for area monitoring',
        'Manned aircraft for defense applications'
      ],
      implications: [
        'Focus on use cases where drones have clear 10x advantage',
        'Emphasize speed, access, and cost benefits in positioning',
        'Consider hybrid solutions combining drones with ground systems'
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Porter's Five Forces Analysis</h2>
        <p className="text-slate-600 mb-6">Assessment of competitive dynamics in the AI-drone market</p>

        <div className="bg-slate-50 rounded-lg p-4">
          <h3 className="font-semibold text-slate-900 mb-3">Overall Industry Attractiveness</h3>
          <div className="flex items-center gap-4">
            <div className="flex-1 bg-slate-200 rounded-full h-3 overflow-hidden">
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-full" style={{ width: '62%' }}></div>
            </div>
            <span className="font-bold text-slate-900">6.2/10</span>
          </div>
          <p className="text-sm text-slate-600 mt-2">Moderate attractiveness - High growth potential offset by intense competition and regulatory complexity</p>
        </div>
      </div>

      {forces.map((force, idx) => (
        <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-900 mb-1">{force.title}</h3>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  force.rating === 'High' ? 'bg-red-100 text-red-700' :
                  force.rating === 'Medium-High' ? 'bg-orange-100 text-orange-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>{force.rating}</span>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-slate-200 rounded-full h-2 w-24 overflow-hidden">
                    <div className={`h-full ${
                      force.rating === 'High' ? 'bg-red-500' :
                      force.rating === 'Medium-High' ? 'bg-orange-500' :
                      'bg-yellow-500'
                    }`} style={{ width: `${force.score * 10}%` }}></div>
                  </div>
                  <span className="text-sm font-semibold text-slate-600">{force.score}/10</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-slate-700 mb-4 bg-slate-50 p-4 rounded-lg border-l-4 border-blue-500">{force.analysis}</p>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-600" />
                Key Factors
              </h4>
              <ul className="space-y-2">
                {force.factors.map((factor, fidx) => (
                  <li key={fidx} className="flex items-start gap-2 text-sm">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-1.5 flex-shrink-0"></span>
                    <span className="text-slate-700">{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Target className="w-4 h-4 text-green-600" />
                Strategic Implications
              </h4>
              <ul className="space-y-2">
                {force.implications.map((impl, iidx) => (
                  <li key={iidx} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{impl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function StrategySection() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Strategic Recommendations</h2>
        <p className="text-slate-600">Actionable strategies for market entry and sustainable competitive advantage</p>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl shadow-lg p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">Recommended Go-To-Market Strategy</h3>
        <div className="bg-white/10 backdrop-blur rounded-lg p-6">
          <p className="text-lg mb-4">"Vertical-First, Defense-Anchored" Approach</p>
          <p className="text-blue-100">Focus on high-margin defense contracts to establish credibility and funding, then expand to commercial security and delivery markets with proven technology.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
            <Shield className="w-6 h-6 text-red-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Phase 1: Defense</h3>
          <p className="text-sm text-slate-600 mb-3">Months 1-12</p>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-red-600 font-bold">•</span>
              Target NATO innovation programs
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 font-bold">•</span>
              Pilot with 2-3 military bases
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 font-bold">•</span>
              Secure €500K-1M contracts
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 font-bold">•</span>
              Obtain security clearances
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <Shield className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Phase 2: Security</h3>
          <p className="text-sm text-slate-600 mb-3">Months 9-18</p>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">•</span>
              Partner with G4S, Securitas
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">•</span>
              Target ports, airports, warehouses
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">•</span>
              Subscription model at €3K-8K/month
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">•</span>
              Achieve 15-20 commercial pilots
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <Package className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Phase 3: Delivery</h3>
          <p className="text-sm text-slate-600 mb-3">Months 15-24</p>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              Pilot with regional logistics companies
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              Focus on rural/suburban routes
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              Revenue share: 15-20% per delivery
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              Scale to 500+ deliveries/day
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-blue-600" />
          Differentiation Strategy
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-semibold text-slate-900 mb-2">1. AI-First Architecture</h4>
              <p className="text-sm text-slate-700 mb-2">Develop proprietary edge AI that enables 10x faster decision-making than competitors</p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Real-time obstacle avoidance with 99.9% accuracy</li>
                <li>• Adaptive route optimization in dynamic environments</li>
                <li>• Predictive maintenance reducing downtime by 40%</li>
              </ul>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h4 className="font-semibold text-slate-900 mb-2">2. Modular Platform Approach</h4>
              <p className="text-sm text-slate-700 mb-2">Single hardware platform with software-defined capabilities for multiple use cases</p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Reduce R&D costs by 60% across product lines</li>
                <li>• Enable rapid customization for customer needs</li>
                <li>• Create recurring software license revenue</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="border-l-4 border-purple-500 pl-4">
              <h4 className="font-semibold text-slate-900 mb-2">3. Compliance-as-a-Service</h4>
              <p className="text-sm text-slate-700 mb-2">Automated regulatory compliance and airspace management</p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Automatic geofencing and no-fly zone updates</li>
                <li>• Digital flight logs for regulatory reporting</li>
                <li>• Insurance integration with flight risk assessment</li>
              </ul>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h4 className="font-semibold text-slate-900 mb-2">4. Ecosystem Partnerships</h4>
              <p className="text-sm text-slate-700 mb-2">Build comprehensive solutions through strategic alliances</p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Integrate with existing enterprise systems (SAP, Oracle)</li>
                <li>• Partner with telecom for 5G connectivity</li>
                <li>• Co-develop with insurance providers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Users className="w-6 h-6 text-green-600" />
          Priority Partnerships
        </h3>
        <div className="space-y-3">
          {[
            { partner: 'Defense Agencies', rationale: 'NATO Innovation Fund, national defense ministries', timeline: 'Q1-Q2', value: 'High' },
            { partner: 'Telecom Providers', rationale: 'Orange, Vodafone for 5G integration and co-marketing', timeline: 'Q2-Q3', value: 'High' },
            { partner: 'Security Companies', rationale: 'G4S, Securitas for channel access to enterprise clients', timeline: 'Q3-Q4', value: 'High' },
            { partner: 'Logistics Companies', rationale: 'Regional carriers (DPD, GLS) before scaling to nationals', timeline: 'Q4-Q5', value: 'Medium' },
            { partner: 'Component Suppliers', rationale: 'Long-term agreements with sensor/battery manufacturers', timeline: 'Q1-Q2', value: 'Medium' },
            { partner: 'Insurance Providers', rationale: 'AXA, Allianz for integrated coverage products', timeline: 'Q2-Q3', value: 'Medium' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div className="flex-1">
                <h4 className="font-semibold text-slate-900">{item.partner}</h4>
                <p className="text-sm text-slate-600">{item.rationale}</p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-slate-500">{item.timeline}</span>
                <span className={`px-3 py-1 rounded-full font-medium ${
                  item.value === 'High' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>{item.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-red-600" />
          Risk Mitigation Strategies
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              risk: 'Regulatory Delays',
              mitigation: 'Engage regulatory consultants early, pursue certifications in parallel across markets, build 6-month buffer into timelines'
            },
            {
              risk: 'Technology Obsolescence',
              mitigation: 'Modular architecture for easy upgrades, continuous R&D at 20% of revenue, patent portfolio building'
            },
            {
              risk: 'Cash Flow Constraints',
              mitigation: 'Milestone-based customer payments, equipment leasing vs. purchase, apply for EU Innovation Fund grants (€1-2M)'
            },
            {
              risk: 'Competitive Pressure',
              mitigation: 'Focus on defensible niches, build switching costs through software integration, pursue exclusive partnerships'
            },
            {
              risk: 'Public Safety Incidents',
              mitigation: 'Comprehensive insurance (€5-10M), redundant safety systems, conservative operational limits, incident response plan'
            },
            {
              risk: 'Supply Chain Disruptions',
              mitigation: 'Dual sourcing for critical components, maintain 3-month inventory buffer, local European suppliers prioritized'
            }
          ].map((item, idx) => (
            <div key={idx} className="p-4 border border-red-100 rounded-lg bg-red-50/50">
              <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                <span className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center text-red-600 text-sm font-bold">{idx + 1}</span>
                {item.risk}
              </h4>
              <p className="text-sm text-slate-700 pl-8">{item.mitigation}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StructureSection() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Business Structure & Financial Analysis</h2>
        <p className="text-slate-600">Assessment of legal structure and budget allocation with recommendations</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Scale className="w-6 h-6 text-blue-600" />
            Legal Structure: SAS
          </h3>
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                Advantages
              </h4>
              <ul className="space-y-2 text-sm text-green-800">
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Flexible governance structure suitable for investor funding rounds</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Limited liability protection for shareholders</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Easier to grant stock options to employees and advisors</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Preferred structure for venture capital investors in France</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Can elect for simplified accounting in early stages</span>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Considerations
              </h4>
              <ul className="space-y-2 text-sm text-yellow-800">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">!</span>
                  <span>Higher formation costs (€1,500-3,000 vs. €500 for SARL)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">!</span>
                  <span>More complex reporting requirements as company scales</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">!</span>
                  <span>Requires president appointment with specific legal duties</span>
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">Assessment</h4>
              <p className="text-sm text-blue-800">✓ <strong>SAS is the optimal structure</strong> for AERION given the need for future venture capital funding, stock option plans for technical talent, and flexibility in governance as the team grows.</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-green-600" />
            Alternative Structures
          </h3>
          <div className="space-y-3">
            {[
              {
                name: 'SARL',
                pros: 'Lower formation costs, simpler governance',
                cons: 'Less attractive to VCs, harder to grant equity',
                verdict: 'Not Recommended'
              },
              {
                name: 'SA (Société Anonyme)',
                pros: 'Highest credibility for large contracts',
                cons: 'Requires €37K minimum capital, complex governance',
                verdict: 'Premature'
              },
              {
                name: 'SAS (Simplified)',
                pros: 'Best for startups seeking VC funding',
                cons: 'Slightly higher costs than SARL',
                verdict: '✓ Recommended'
              }
            ].map((structure, idx) => (
              <div key={idx} className={`p-4 rounded-lg border-2 ${
                structure.verdict === '✓ Recommended'
                  ? 'border-green-300 bg-green-50'
                  : structure.verdict === 'Not Recommended'
                  ? 'border-red-200 bg-red-50'
                  : 'border-yellow-200 bg-yellow-50'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-slate-900">{structure.name}</h4>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${
                    structure.verdict === '✓ Recommended'
                      ? 'bg-green-200 text-green-800'
                      : structure.verdict === 'Not Recommended'
                      ? 'bg-red-200 text-red-800'
                      : 'bg-yellow-200 text-yellow-800'
                  }`}>{structure.verdict}</span>
                </div>
                <p className="text-xs text-slate-600 mb-1"><strong>Pros:</strong> {structure.pros}</p>
                <p className="text-xs text-slate-600"><strong>Cons:</strong> {structure.cons}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Budget Analysis: €80,000 Initial Capital</h3>

        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-red-900 mb-2">Critical Assessment: Insufficient Budget</h4>
              <p className="text-sm text-red-800 mb-2">
                The proposed €80,000 budget is <strong>significantly undercapitalized</strong> for an AI-drone hardware company. This funding level may only sustain operations for 3-6 months before requiring additional capital.
              </p>
              <p className="text-sm text-red-800">
                <strong>Recommended minimum:</strong> €250,000-350,000 for viable 12-18 month runway to achieve meaningful milestones.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <h4 className="font-semibold text-slate-900 mb-3">Proposed €80K Allocation</h4>
            <div className="space-y-2">
              {[
                { category: 'R&D / Prototyping', amount: 25000, percent: 31 },
                { category: 'Personnel (6 months)', amount: 30000, percent: 38 },
                { category: 'Legal / Compliance', amount: 8000, percent: 10 },
                { category: 'Marketing / Sales', amount: 5000, percent: 6 },
                { category: 'Operations / Infrastructure', amount: 7000, percent: 9 },
                { category: 'Reserve / Contingency', amount: 5000, percent: 6 }
              ].map((item, idx) => (
                <div key={idx} className="bg-slate-50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-900">{item.category}</span>
                    <span className="text-sm font-bold text-slate-900">€{item.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-slate-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${item.percent}%` }}></div>
                    </div>
                    <span className="text-xs text-slate-600">{item.percent}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-3">Recommended €300K Allocation</h4>
            <div className="space-y-2">
              {[
                { category: 'R&D / Prototyping', amount: 80000, percent: 27 },
                { category: 'Personnel (12 months)', amount: 120000, percent: 40 },
                { category: 'Legal / Compliance / Certifications', amount: 35000, percent: 12 },
                { category: 'Marketing / Sales', amount: 25000, percent: 8 },
                { category: 'Operations / Infrastructure', amount: 20000, percent: 7 },
                { category: 'Reserve / Contingency', amount: 20000, percent: 7 }
              ].map((item, idx) => (
                <div key={idx} className="bg-green-50 rounded-lg p-3 border border-green-100">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-900">{item.category}</span>
                    <span className="text-sm font-bold text-green-700">€{item.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-green-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: `${item.percent}%` }}></div>
                    </div>
                    <span className="text-xs text-slate-600">{item.percent}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-4">
          <h4 className="font-semibold text-slate-900 mb-3">Budget Gap Analysis & Recommendations</h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-600 font-bold text-xs">1</span>
              </div>
              <div>
                <p className="font-medium text-slate-900">Personnel Constraints</p>
                <p className="text-slate-600">€80K only covers 2-3 part-time employees for 6 months. Need minimum €120K for 12-month runway with 2 full-time engineers (CTO + AI specialist).</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-600 font-bold text-xs">2</span>
              </div>
              <div>
                <p className="font-medium text-slate-900">Certification Costs Underestimated</p>
                <p className="text-slate-600">EASA drone certifications cost €20-35K. Current €8K legal budget insufficient. Recommend €35K allocation.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-600 font-bold text-xs">3</span>
              </div>
              <div>
                <p className="font-medium text-slate-900">Prototype Development</p>
                <p className="text-slate-600">€25K only allows 1-2 basic prototypes. Need €80K for 3-5 functional prototypes with AI integration for proper testing and pilot programs.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-600 font-bold text-xs">4</span>
              </div>
              <div>
                <p className="font-medium text-slate-900">Recommended Funding Strategy</p>
                <p className="text-slate-600">
                  Supplement €80K with: (a) French Tech Seed grant: €30-50K, (b) BPI France Innovation loan: €50-100K at low interest,
                  (c) Business angel investment: €100-150K for 10-15% equity, (d) EU Horizon Europe: €100-200K (longer timeline)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Optimized €80K Survival Strategy</h3>
        <p className="text-slate-600 mb-4">If additional funding cannot be secured immediately, focus on capital-efficient validation approach:</p>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">Months 1-3: Validate</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Software-only AI simulation (€5K)</li>
              <li>• Customer discovery interviews (€2K)</li>
              <li>• Defense RFP responses (€3K)</li>
              <li>• Grant applications (€2K)</li>
              <li><strong>Burn: €12K</strong></li>
            </ul>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-semibold text-green-900 mb-2">Months 4-6: Build MVP</h4>
            <ul className="text-sm text-green-800 space-y-1">
              <li>• Single functional prototype (€20K)</li>
              <li>• Basic AI integration (€10K)</li>
              <li>• Pilot with 1-2 customers (€5K)</li>
              <li>• Part-time CTO equity hire (€8K)</li>
              <li><strong>Burn: €43K</strong></li>
            </ul>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h4 className="font-semibold text-purple-900 mb-2">Months 7-9: Fundraise</h4>
            <ul className="text-sm text-purple-800 space-y-1">
              <li>• Investor pitch materials (€3K)</li>
              <li>• Demo refinement (€5K)</li>
              <li>• LOIs from pilot customers (€2K)</li>
              <li>• Legal for funding round (€5K)</li>
              <li><strong>Burn: €15K + €10K reserve</strong></li>
            </ul>
          </div>
        </div>

        <div className="mt-4 bg-green-100 border border-green-300 rounded-lg p-4">
          <p className="text-sm text-green-900">
            <strong>Goal:</strong> Use €80K to reach fundable milestones (working prototype + 2-3 LOIs) within 9 months, then raise €300-500K seed round.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
