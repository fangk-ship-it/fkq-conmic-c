(function () {
  function initScenePlayer(container, options) {
    if (!container) return null;

    const defaults = {
      scenes: [
        {
          id: "scene1",
          image: "images/scene1.png",
          text: "他先看見的，是生活本身。"
        },
        {
          id: "scene2",
          image: "images/scene2.png",
          text: "每一道味道都被記錄下來。"
        },
        {
          id: "scene3",
          image: "images/scene3.png",
          text: "零碎的片段，開始變得有結構。"
        },
        {
          id: "scene4",
          image: "images/scene4.png",
          text: "故事，終於被畫了出來。"
        }
      ],
      buttonText: "下一步"
    };

    const config = Object.assign({}, defaults, options || {});
    const scenes = Array.isArray(config.scenes) && config.scenes.length ? config.scenes : defaults.scenes;
    let currentIndex = 0;

    const root = document.createElement("section");
    root.className = "sp-player";
    root.innerHTML = `
      <div class="sp-shell">
        <div class="sp-stage">
          <div class="sp-image"></div>
          <div class="sp-light"></div>
          <div class="sp-vignette"></div>
          <div class="sp-motion"></div>
          <div class="sp-text-wrap">
            <div class="sp-text-card">
              <span class="sp-scene-label"></span>
              <p class="sp-scene-text"></p>
            </div>
          </div>
        </div>
        <div class="sp-controls">
          <div class="sp-progress"></div>
          <button type="button" class="sp-button"></button>
        </div>
      </div>
    `;

    container.innerHTML = "";
    container.appendChild(root);

    const imageEl = root.querySelector(".sp-image");
    const motionEl = root.querySelector(".sp-motion");
    const labelEl = root.querySelector(".sp-scene-label");
    const textEl = root.querySelector(".sp-scene-text");
    const progressEl = root.querySelector(".sp-progress");
    const buttonEl = root.querySelector(".sp-button");

    buttonEl.textContent = config.buttonText;

    function renderScene(index) {
      const scene = scenes[index];
      const sceneNumber = index + 1;
      imageEl.style.setProperty("--sp-image", `url("${scene.image}")`);
      motionEl.className = `sp-motion scene-${sceneNumber}`;
      labelEl.textContent = `Scene ${sceneNumber}`;
      textEl.textContent = scene.text;
      progressEl.textContent = `${sceneNumber} / ${scenes.length}`;

      root.classList.remove("is-animating");
      void root.offsetWidth;
      root.classList.add("is-animating");
    }

    buttonEl.addEventListener("click", function () {
      currentIndex = (currentIndex + 1) % scenes.length;
      renderScene(currentIndex);
    });

    renderScene(currentIndex);

    return {
      next: function () {
        buttonEl.click();
      },
      goTo: function (index) {
        if (index < 0 || index >= scenes.length) return;
        currentIndex = index;
        renderScene(currentIndex);
      },
      destroy: function () {
        container.innerHTML = "";
      }
    };
  }

  window.initScenePlayer = initScenePlayer;
})();
