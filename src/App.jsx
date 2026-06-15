import { useEffect, useRef, useState } from "react";

import { createImagePreview } from "./imagePreview.js";

export function App() {
  const [logoSrc, setLogoSrc] = useState("/assets/harvard-lockup.png");
  const [paperSrc, setPaperSrc] = useState("/assets/research-paper.png");
  const logoInputRef = useRef(null);
  const paperInputRef = useRef(null);
  const objectUrlsRef = useRef([]);

  useEffect(
    () => () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    },
    [],
  );

  const replaceImage = (event, setSource) => {
    const [file] = event.target.files;
    if (!file) return;

    try {
      const previewUrl = createImagePreview(file);
      objectUrlsRef.current.push(previewUrl);
      setSource(previewUrl);
    } catch (error) {
      window.alert(error.message);
    } finally {
      event.target.value = "";
    }
  };

  return (
    <main className="page-shell">
      <article className="poster" aria-label="Harvard women anti-aging study poster">
        <header className="hero">
          <button
            className="image-picker logo-picker"
            type="button"
            aria-label="点击替换顶部图片"
            title="点击替换图片"
            onClick={() => logoInputRef.current?.click()}
          >
            <img className="harvard-lockup" src={logoSrc} alt="Harvard University" />
            <span className="image-picker-hint">点击替换图片</span>
          </button>
          <input
            ref={logoInputRef}
            className="visually-hidden"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(event) => replaceImage(event, setLogoSrc)}
          />
          <h1 className="headline" contentEditable suppressContentEditableWarning>
            哈佛研究： 女性
          </h1>
          <div className="highlight">
            <strong contentEditable suppressContentEditableWarning>
              8周年轻5岁！
            </strong>
          </div>
          <div className="subheads">
            <p className="english-title" contentEditable suppressContentEditableWarning>
              Harvard Study: Women Are 8 Weeks Younger Than 5 Weeks!
            </p>
            <p className="chinese-title" contentEditable suppressContentEditableWarning>
              哈佛逆龄行为清单8个小事8周年轻5岁
            </p>
            <p className="english-caption" contentEditable suppressContentEditableWarning>
              Harvard Anti-Aging Behavior Checklist 8 Little Things 8 Weeks Young 5 Years Old
            </p>
          </div>
        </header>
        <figure className="paper">
          <button
            className="image-picker paper-picker"
            type="button"
            aria-label="点击替换论文图片"
            title="点击替换图片"
            onClick={() => paperInputRef.current?.click()}
          >
            <img
              src={paperSrc}
              alt="Research paper excerpt about reversal of biological age in women"
            />
            <span className="image-picker-hint">点击替换图片</span>
          </button>
          <input
            ref={paperInputRef}
            className="visually-hidden"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(event) => replaceImage(event, setPaperSrc)}
          />
        </figure>
      </article>
    </main>
  );
}
