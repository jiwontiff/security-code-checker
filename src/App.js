import './App.css';
import React, { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, Copy, Download, Upload, Zap, Code, FileText } from 'lucide-react';

const SecurityCodeChecker = () => {
  const [inputCode, setInputCode] = useState('');
  const [outputCode, setOutputCode] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [vulnerabilities, setVulnerabilities] = useState([]);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('java');
  const [totalVulnerabilities, setTotalVulnerabilities] = useState(0);
  const [securityStatus, setSecurityStatus] = useState('');

  const handleAnalyze = async () => {
    if (!inputCode.trim()) return;
    
    setIsAnalyzing(true);
    setAnalysisComplete(false);
    
    // 시뮬레이션된 분석 과정
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // 예시 취약점 데이터
    const mockVulnerabilities = [
      {
        id: 1,
        type: 'CWE-89',
        severity: 'High',
        description: 'SQL Injection 취약점',
        line: 5,
        suggestion: 'Prepared Statement 사용 권장'
      },
      {
        id: 2,
        type: 'CWE-79',
        severity: 'Medium',
        description: 'Cross-site Scripting (XSS)',
        line: 12,
        suggestion: '입력값 검증 및 이스케이프 처리'
      }
    ];

    const totalVulns = mockVulnerabilities.length;
    const highSeverityCount = mockVulnerabilities.filter(v => v.severity === 'High').length;
    
    // 보안 상태 결정
    let status = 'secure';
    if (totalVulns === 0) {
      status = 'secure';
    } else if (highSeverityCount > 0) {
      status = 'vulnerable';
    } else {
      status = 'warning';
    }

    setTotalVulnerabilities(totalVulns);
    setSecurityStatus(status);

    // 수정된 코드 예시
    const fixedCode = selectedLanguage === 'java' ? 
`// 수정된 안전한 Java 코드
String query = "SELECT * FROM users WHERE id = ?";
PreparedStatement pstmt = connection.prepareStatement(query);
pstmt.setInt(1, userId);
ResultSet rs = pstmt.executeQuery();

// XSS 방지를 위한 입력값 검증
String userInput = request.getParameter("input");
if (userInput != null) {
    userInput = StringEscapeUtils.escapeHtml4(userInput);
    response.getWriter().print(userInput);
}` :
`// 수정된 안전한 C 코드
char buffer[256];  // 충분한 크기로 선언
char* userInput = argv[1];

// 안전한 문자열 복사
if (userInput != NULL && strlen(userInput) < sizeof(buffer)) {
    strncpy(buffer, userInput, sizeof(buffer) - 1);
    buffer[sizeof(buffer) - 1] = '\\0';  // null terminator 보장
    printf("Hello %s\\n", buffer);
} else {
    printf("Invalid input\\n");
}`;

    setVulnerabilities(mockVulnerabilities);
    setOutputCode(fixedCode);
    setIsAnalyzing(false);
    setAnalysisComplete(true);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const getSecurityStatusInfo = (status) => {
    switch (status) {
      case 'vulnerable':
        return {
          className: 'status-card status-vulnerable',
          icon: AlertTriangle,
          text: '취약',
          description: '높은 위험도의 보안 취약점이 발견되었습니다'
        };
      case 'warning':
        return {
          className: 'status-card status-warning',
          icon: AlertTriangle,
          text: '주의',
          description: '중간 위험도의 보안 취약점이 발견되었습니다'
        };
      case 'secure':
        return {
          className: 'status-card status-secure',
          icon: CheckCircle,
          text: '양호',
          description: '심각한 보안 취약점이 발견되지 않았습니다'
        };
      default:
        return {
          className: 'status-card',
          icon: Shield,
          text: '분석 대기',
          description: '코드 분석을 시작해주세요'
        };
    }
  };

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'High': return 'severity-badge severity-high';
      case 'Medium': return 'severity-badge severity-medium';
      case 'Low': return 'severity-badge severity-low';
      default: return 'severity-badge';
    }
  };

  return (
    <div className="security-app">
      {/* Header */}
      <header className="app-header">
        <div className="header-container">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon">
                <Shield size={24} />
              </div>
              <div className="logo-text">
                <h1>SecureCode AI</h1>
                <p>AI 기반 코드 보안 검사 도구</p>
              </div>
            </div>
            <div className="language-selector">
              <label>언어 선택:</label>
              <select 
                value={selectedLanguage} 
                onChange={(e) => setSelectedLanguage(e.target.value)}
              >
                <option value="c">C/C++</option>
                <option value="java">Java</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-container">
        <div className="content-grid">
          
          {/* Input Section */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">
                <Code size={20} />
                <h2>소스 코드 입력</h2>
              </div>
              <div className="card-buttons">
                <button className="icon-button">
                  <Upload size={16} />
                </button>
              </div>
            </div>
            
            <div className="input-section">
              <textarea
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder={`여기에 ${selectedLanguage === 'java' ? 'Java' : 'C/C++'} 코드를 입력하세요...

${selectedLanguage === 'java' ? 
`예시:
String query = "SELECT * FROM users WHERE id = " + userId;
Statement stmt = connection.createStatement();
ResultSet rs = stmt.executeQuery(query);` :
`예시:
char buffer[10];
strcpy(buffer, user_input);
printf("Hello %s", user_input);`}`}
                className="code-textarea"
              />
              
              <div className="input-footer">
                <div className="char-count">
                  {inputCode.length} characters
                </div>
                <button
                  onClick={handleAnalyze}
                  disabled={!inputCode.trim() || isAnalyzing}
                  className="analyze-button"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="spinner"></div>
                      <span>분석 중...</span>
                    </>
                  ) : (
                    <>
                      <Zap size={16} />
                      <span>보안 검사 시작</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Output Section */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">
                <CheckCircle size={20} />
                <h2>수정된 코드</h2>
              </div>
              {analysisComplete && (
                <div className="card-buttons">
                  <button 
                    onClick={() => copyToClipboard(outputCode)}
                    className="icon-button"
                  >
                    <Copy size={16} />
                  </button>
                  <button className="icon-button">
                    <Download size={16} />
                  </button>
                </div>
              )}
            </div>
            
            <div className="input-section">
              {!analysisComplete ? (
                <div className="output-placeholder">
                  <div className="placeholder-content">
                    <Shield className="placeholder-icon" size={64} />
                    <h3>보안 검사 결과가 여기에 표시됩니다</h3>
                    <p>왼쪽에 코드를 입력하고 검사를 시작해보세요</p>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="success-banner">
                    <div className="success-content">
                      <CheckCircle size={20} />
                      <span>취약점이 수정된 안전한 코드</span>
                    </div>
                  </div>
                  
                  <textarea
                    value={outputCode}
                    readOnly
                    className="result-textarea"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Security Status Summary */}
        {analysisComplete && (
          <div className="status-grid">
            {/* Security Status */}
            <div className={getSecurityStatusInfo(securityStatus).className}>
              <div className="status-header">
                {React.createElement(getSecurityStatusInfo(securityStatus).icon, { size: 24 })}
                <span className="status-title">{getSecurityStatusInfo(securityStatus).text}</span>
              </div>
              <p className="status-description">{getSecurityStatusInfo(securityStatus).description}</p>
            </div>

            {/* Total Vulnerabilities */}
            <div className="status-card">
              <div className="status-header">
                <FileText size={24} color="#2563eb" />
                <span className="status-title" style={{color: '#111827'}}>총 취약점</span>
              </div>
              <div>
                <span className={`stat-number ${totalVulnerabilities > 0 ? 'text-red' : 'text-green'}`} 
                      style={{color: totalVulnerabilities > 0 ? '#dc2626' : '#16a34a'}}>
                  {totalVulnerabilities}
                </span>
                <span className="stat-unit">개</span>
              </div>
            </div>

            {/* Language Info */}
            <div className="status-card">
              <div className="status-header">
                <Code size={24} color="#7c3aed" />
                <span className="status-title" style={{color: '#111827'}}>분석 언어</span>
              </div>
              <span className="stat-number" style={{color: '#7c3aed'}}>
                {selectedLanguage === 'java' ? 'Java' : 'C/C++'}
              </span>
            </div>
          </div>
        )}

        {/* Vulnerability Report */}
        {analysisComplete && vulnerabilities.length > 0 && (
          <div className="card">
            <div className="card-header">
              <div className="card-title">
                <AlertTriangle size={20} color="#ea580c" />
                <h2>보안 취약점 분석 결과</h2>
              </div>
              <div className="card-buttons">
                <button className="icon-button">
                  <FileText size={16} />
                </button>
              </div>
            </div>
            
            <div className="input-section">
              <div>
                {vulnerabilities.map((vuln) => (
                  <div key={vuln.id} className="vulnerability-item">
                    <div className="vulnerability-header">
                      <span className={getSeverityClass(vuln.severity)}>
                        {vuln.severity}
                      </span>
                      <span className="cwe-tag">
                        {vuln.type}
                      </span>
                      <span className="line-info">
                        Line {vuln.line}
                      </span>
                    </div>
                    <h3 className="vulnerability-title">{vuln.description}</h3>
                    <p className="vulnerability-suggestion">{vuln.suggestion}</p>
                  </div>
                ))}
              </div>
              
              <div className="security-score">
                <div className="score-header">
                  <Shield size={20} />
                  <span className="score-title">보안 점수</span>
                </div>
                <div className="score-bar-container">
                  <div className="score-bar">
                    <div 
                      className={`score-fill ${securityStatus}`}
                      style={{width: securityStatus === 'secure' ? '90%' : securityStatus === 'warning' ? '60%' : '30%'}}
                    ></div>
                  </div>
                  <span className="score-number">
                    {securityStatus === 'secure' ? '90' : securityStatus === 'warning' ? '60' : '30'}/100
                  </span>
                </div>
                <p className="score-description">
                  {securityStatus === 'secure' ? 
                    '코드가 안전합니다! 주요 보안 취약점이 발견되지 않았습니다.' :
                    securityStatus === 'warning' ?
                    '중간 수준의 취약점이 발견되어 개선이 필요합니다.' :
                    '높은 위험도의 취약점이 발견되어 즉시 수정이 필요합니다.'
                  }
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default SecurityCodeChecker;