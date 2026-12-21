import { createSignal, For } from "solid-js";

const focusAreas = [
  { icon: "☁", title: "Cloud · AWS", description: "클라우드 인프라의 구성 요소와 네트워크 경계를 이해하고 안전한 아키텍처를 설계하는 데 관심이 있습니다.", tags: ["EC2", "S3", "VPC", "IAM", "RDS"] },
  { icon: "⌘", title: "Infrastructure", description: "서버 운영의 기본기를 익히고 환경을 코드로 관리해 반복 가능한 인프라를 만드는 것을 지향합니다.", tags: ["Linux", "Docker", "Terraform", "Networking"] },
  { icon: "⟳", title: "DevOps · Delivery", description: "코드 변경부터 테스트, 빌드, 배포까지 이어지는 흐름을 자동화하고 개선하는 방법을 학습합니다.", tags: ["Git", "GitHub Actions", "CI/CD"] },
  { icon: "◉", title: "Observability", description: "서비스의 상태를 숫자와 기록으로 파악하고 장애를 빠르게 발견할 수 있는 운영 환경에 관심이 있습니다.", tags: ["Metrics", "Logging", "Monitoring"] },
  { icon: "⛨", title: "Security", description: "최소 권한 원칙과 비밀 정보 관리 등 처음부터 고려해야 할 보안 기본기를 중요하게 생각합니다.", tags: ["IAM", "Least Privilege", "Secrets"] },
  { icon: "↗", title: "Continuous Learning", description: "학습한 내용을 문서와 실습으로 남기고, 작은 단위의 개선을 꾸준히 쌓아갑니다.", tags: ["Documentation", "Hands-on", "Git"] },
];
const principles = [
  ["Understand the why", "명령어를 외우기보다 왜 필요한지, 어떤 원리로 동작하는지 이해합니다."],
  ["Make it repeatable", "누구나 같은 결과를 얻을 수 있도록 과정을 문서화하고 자동화합니다."],
  ["Improve continuously", "작은 피드백과 회고를 통해 시스템과 역량을 함께 개선합니다."],
];
function SectionHeading(props) {
  return <div class="section-head"><div><div class="section-kicker">{props.number} / {props.kicker}</div><h2 id={props.id}>{props.title}</h2></div>{props.description && <p class="section-intro">{props.description}</p>}</div>;
}
export default function App() {
  const [menuOpen, setMenuOpen] = createSignal(false);
  const year = new Date().getFullYear();
  const closeMenu = () => setMenuOpen(false);
  return <>
    <a class="skip-link" href="#main">본문 바로가기</a>
    <header class="shell site-header">
      <a class="brand" href="#top" aria-label="Cloud Log 홈">cloud<span class="brand-mark">.</span>log</a>
      <button class="menu-toggle" type="button" aria-label={menuOpen() ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={menuOpen()} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen())}><span></span><span></span><span></span></button>
      <nav classList={{nav:true,"nav-open":menuOpen()}} id="primary-nav" aria-label="주요 메뉴">
        <a href="#about" onClick={closeMenu}>소개</a><a href="#focus" onClick={closeMenu}>관심 분야</a><a href="#journey" onClick={closeMenu}>성장 방향</a><a href="#contact" onClick={closeMenu}>연락</a>
      </nav>
    </header>
    <main id="main">
      <section class="shell hero" id="top" aria-labelledby="hero-title">
        <div>
          <div class="eyebrow"><span class="pulse" aria-hidden="true"></span> JUNIOR CLOUD ENGINEER</div>
          <h1 id="hero-title">안정적인 서비스를 만드는<br/><span class="accent">인프라 엔지니어</span>를 꿈꿉니다.</h1>
          <p class="hero-copy">안녕하세요. AWS 클라우드 엔지니어와 DevOps·인프라 엔지니어를 목표로 성장하고 있는 주니어 개발자입니다. 작은 자동화부터 안정적인 운영 환경까지, 원리를 이해하고 직접 구축하며 배운 내용을 기록합니다.</p>
          <div class="actions"><a class="z-button z-button-primary" href="#focus">관심 기술 살펴보기 <span aria-hidden="true">↘</span></a><a class="z-button z-button-quiet" href="#contact">함께 이야기하기</a></div>
        </div>
        <aside class="terminal" aria-label="엔지니어링 관심 분야">
          <div class="terminal-top" aria-hidden="true"><i></i><i></i><i></i></div>
          <div><span class="prompt">$</span> whoami</div><div><span class="value">junior</span> cloud engineer</div><br/>
          <div><span class="key">focus</span>: <span class="value">cloud & automation</span></div><div><span class="key">platform</span>: AWS</div><div><span class="key">mindset</span>: learn · build · improve</div>
          <div class="terminal-note"># 꾸준히 배우고, 직접 만들고, 기록합니다.</div>
        </aside>
      </section>
      <section class="section" id="about" aria-labelledby="about-title"><div class="shell">
        <SectionHeading number="01" kicker="ABOUT" id="about-title" title="기술을 이해하고, 운영을 생각합니다." description="개발 경험을 바탕으로 애플리케이션이 안정적으로 배포되고 운영되는 과정에 관심을 넓히고 있습니다."/>
        <div class="grid">
          <article class="z-card"><div class="card-icon" aria-hidden="true">⌘</div><h3>기초부터 탄탄하게</h3><p>Linux, 네트워크, 서버와 클라우드의 기본 원리를 이해하고 문제를 단계적으로 해결하는 습관을 기릅니다.</p></article>
          <article class="z-card"><div class="card-icon" aria-hidden="true">⇄</div><h3>반복 작업은 자동화</h3><p>CI/CD와 IaC를 학습하며 배포 과정을 일관되고 재현 가능하게 만드는 방법을 익힙니다.</p></article>
          <article class="z-card"><div class="card-icon" aria-hidden="true">⌁</div><h3>운영 관점으로 개선</h3><p>모니터링과 로그를 통해 시스템 상태를 파악하고, 가용성·보안·비용을 함께 고려합니다.</p></article>
        </div>
      </div></section>
      <section class="section" id="focus" aria-labelledby="focus-title"><div class="shell">
        <SectionHeading number="02" kicker="TECHNICAL FOCUS" id="focus-title" title="관심 있게 학습하는 영역" description="현재의 학습 방향을 정리한 목록입니다. 실제 숙련도나 실무 경험을 과장하지 않고, 학습과 프로젝트를 통해 하나씩 채워가고 있습니다."/>
        <div class="grid"><For each={focusAreas}>{area=><article class="z-card"><div class="card-icon" aria-hidden="true">{area.icon}</div><h3>{area.title}</h3><p>{area.description}</p><div class="tag-list"><For each={area.tags}>{tag=><span class="tag">{tag}</span>}</For></div></article>}</For></div>
      </div></section>
      <section class="section" id="journey" aria-labelledby="journey-title"><div class="shell">
        <SectionHeading number="03" kicker="GROWTH PATH" id="journey-title" title="배우고 싶은 것, 만들어 보고 싶은 것" description="아직 성장 중인 단계인 만큼, 학습 목표를 실제로 동작하는 결과물로 연결하는 데 집중합니다."/>
        <div class="journey">
          <article class="z-card"><div class="journey-label">NOW · FOUNDATION</div><h3>기본기를 실습으로 연결하기</h3><ul><li>Linux와 네트워크 기초를 명확하게 이해하기</li><li>AWS 핵심 서비스로 작은 인프라 구성하기</li><li>Git 기반 협업과 자동화 흐름 익히기</li></ul></article>
          <article class="z-card"><div class="journey-label">NEXT · BUILD & OPERATE</div><h3>배포부터 운영까지 경험하기</h3><ul><li>Terraform으로 인프라 구성 과정을 코드화하기</li><li>CI/CD 파이프라인을 설계하고 배포 자동화하기</li><li>모니터링·로그·보안까지 고려한 프로젝트 완성하기</li></ul></article>
        </div>
      </div></section>
      <section class="section" aria-labelledby="values-title"><div class="shell">
        <SectionHeading number="04" kicker="PRINCIPLES" id="values-title" title="일하는 태도"/>
        <div class="principles"><For each={principles}>{item=><div class="principle"><strong>{item[0]}</strong><p>{item[1]}</p></div>}</For></div>
      </div></section>
      <section class="section" id="contact" aria-labelledby="contact-title"><div class="shell">
        <div class="contact"><div><div class="section-kicker">05 / CONTACT</div><h2 id="contact-title">함께 배우고 성장하고 싶습니다.</h2><p>프로젝트와 기술에 관한 이야기는 GitHub를 통해 나눌 수 있습니다.</p></div><a class="z-button z-button-primary" href="https://github.com/meoemoeme" target="_blank" rel="noopener noreferrer">GitHub 프로필 보기 <span aria-hidden="true">↗</span></a></div>
      </div></section>
    </main>
    <footer class="shell"><span>© {year} Cloud Log. Built with care.</span><span>Learn · Build · Improve</span></footer>
  </>;
}
