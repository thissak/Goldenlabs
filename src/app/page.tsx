import Image from "next/image";

const LEXUS = "https://car.goldenlabs.dev/lexus";
const MAIL = "hello@goldenlabs.dev";

const FULL = "100vw";
const HALF = "(max-width: 760px) 100vw, 48vw";

// from the front bumper to the rear one, as in paints.webp
const PAINTS = ["소닉 티타늄", "소닉 크롬", "화이트 노바", "소닉 코퍼", "소우", "그라파이트 블랙", "소닉 이리듐"];

const SERVICES = [
  { name: "3D", items: ["실시간 3D 웹 쇼룸", "설계 모델 경량화", "재질과 조명"] },
  { name: "소프트웨어", items: ["웹 서비스", "iOS·Android 앱", "클라우드 구축과 운영"] },
];

function Picture({ file, alt, caption, sizes, shape }: { file: string; alt: string; caption?: string; sizes: string; shape: "wide" | "tall" }) {
  return (
    <figure>
      <div className={shape}>
        <Image src={`/cars/${file}.webp`} alt={alt} fill quality={85} sizes={sizes} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <header>
        <a href="#top" className="mark">Goldenlabs</a>
        <nav aria-label="페이지 안">
          <a href="#work">작업</a>
          <a href="#services">하는 일</a>
          <a href="#contact">문의</a>
        </nav>
      </header>

      <main id="top">
        <section className="stage first">
          <div className="view">
            <Image src="/cars/studio-front-off.webp" alt="" fill preload quality={100} sizes="(max-aspect-ratio: 1/1) 250vw, 100vw" />
            <Image className="lamps" src="/cars/studio-front.webp" alt="전조등을 켠 소닉 코퍼 색 Lexus ES 500e의 정면" fill preload quality={100} sizes="(max-aspect-ratio: 1/1) 250vw, 100vw" />
          </div>
          <div className="words">
            <h1>3D 웹 쇼룸과<br />소프트웨어 제작</h1>
            <div className="now">
              <p>Lexus ES 500e 웹 쇼룸</p>
              <a className="open" href={LEXUS}>쇼룸 열기</a>
            </div>
          </div>
        </section>

        <article id="work">
          <div className="halves intro">
            <h2>Lexus ES 500e</h2>
            <div>
              <p>외장과 실내를 모두 담은 실시간 3D 웹 쇼룸입니다. 차체색을 바꾸고, 네 문을 열고, 원하는 좌석에서 실내를 볼 수 있습니다.</p>
              <p className="soft">2026년. 모델 경량화, 재질과 조명, 웹 개발. 외장 모델 용량 5.7MB (원본 424MB).</p>
              <a className="open" href={LEXUS}>쇼룸 열기</a>
            </div>
          </div>

          <Picture file="doors" alt="네 문을 모두 연 Lexus ES 500e" sizes={FULL} shape="wide" />

          <div className="halves inset">
            <Picture file="lamp" alt="Lexus ES 500e의 헤드램프" caption="헤드램프" sizes={HALF} shape="tall" />
            <Picture file="tail" alt="Lexus ES 500e의 후미등" caption="후미등" sizes={HALF} shape="tall" />
          </div>

          <div className="paints">
            <Picture file="paints" alt="일곱 가지 차체색을 한 대에 나누어 칠한 Lexus ES 500e의 옆모습" sizes={FULL} shape="wide" />
            <ul aria-label="차체색">
              {PAINTS.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </div>

          <div className="inset">
            <Picture file="driver" alt="운전석에서 본 Lexus ES 500e의 실내" caption="운전석" sizes="92vw" shape="wide" />
          </div>
          <div className="halves inset">
            <Picture file="console" alt="Lexus ES 500e의 센터 콘솔과 화면" caption="센터 콘솔" sizes={HALF} shape="tall" />
            <Picture file="back" alt="뒷좌석에서 본 Lexus ES 500e의 실내" caption="뒷좌석" sizes={HALF} shape="tall" />
          </div>
        </article>

        <section id="services" className="halves intro">
          <h2>하는 일</h2>
          <div className="halves lists">
            {SERVICES.map((s) => (
              <div key={s.name}>
                <h3>{s.name}</h3>
                <ul>{s.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="stage">
          <div className="view">
            <Image src="/cars/studio-rear.webp" alt="후미등을 켠 소닉 코퍼 색 Lexus ES 500e의 후면" fill quality={100} sizes="(max-aspect-ratio: 1/1) 250vw, 100vw" />
          </div>
          <div className="words">
            <div>
              <h2>문의</h2>
              <a className="mail" href={`mailto:${MAIL}`}>{MAIL}</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Goldenlabs</p>
        <p>골든랩이 직접 모델링한 웹 쇼룸 화면입니다. 렉서스 공식 페이지가 아닙니다. Lexus는 Toyota Motor Corporation의 상표입니다.</p>
      </footer>
    </>
  );
}
