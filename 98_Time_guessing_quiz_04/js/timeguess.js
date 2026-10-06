"use strict";

const timer = document.getElementById("timer");
const btn_start = document.getElementById("btn_start");
const btn_stop = document.getElementById("btn_stop");
const btn_reset = document.getElementById("btn_reset");
const message = document.querySelector(".message-container");

// 音声ファイル
const start_sound = new Audio("./sound/start.mp3");
const stop1_sound = new Audio("./sound/stop1.mp3");
const stop2_sound = new Audio("./sound/stop2.mp3");
const reset_sound = new Audio("./sound/reset.mp3");

// 何秒あてにするか入力
let setSecond = Number(
  prompt("何秒あてにする？（半角数字で入力してね）", "10")
);

// 表示する秒数を変更
message.innerHTML = `<i class="fa fa-heart faa-tada animated" aria-hidden="true"></i>
   ちょうど${setSecond}秒でストップしてね！
   <i class="fa fa-heart faa-tada animated" aria-hidden="true"></i>`;

let startTime;
let timeoutid;
let stopTime = 0;

// ボタンを"初期"状態とする
setButtonStateInitial();

////////////////////////
// Startボタンクリック
////////////////////////
btn_start.addEventListener(
  "click",
  function () {
    start_sound.play();

    setButtonStateRunning();

    startTime = Date.now();
    countUp();
  },
  false
);

////////////////////////
// Stopボタンクリック
////////////////////////
btn_stop.addEventListener(
  "click",
  function () {
    setButtonStateStopped();

    clearTimeout(timeoutid);
    stopTime = Date.now() - startTime;

    // 指定した秒数台でストップできた場合
    if (stopTime >= setSecond * 1000 && stopTime < (setSecond + 1) * 1000) {
      // 成功
      stop2_sound.play();

      // 花火を表示
      document.body.style.backgroundImage = 'url("./img/fireworks.gif")';
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      document.body.style.backgroundRepeat = "no-repeat";
      document.body.style.backgroundAttachment = "fixed";
    } else {
      // 失敗
      stop1_sound.play();
    }
  },
  false
);

////////////////////////
// Resetボタンクリック
////////////////////////
btn_reset.addEventListener(
  "click",
  function () {
    reset_sound.play();

    setButtonStateInitial();

    timer.textContent = "00:00.000";
    stopTime = 0;

    // 背景を元に戻す
    document.body.style.backgroundImage = "none";

    // もう一度、秒数を入力する
    setSecond = Number(
      prompt("何秒あてにする？（半角数字で入力してね）", "10")
    );

    // メッセージを変更
    message.innerHTML = `<i class="fa fa-heart faa-tada animated" aria-hidden="true"></i>
       ちょうど${setSecond}秒でストップしてね！
       <i class="fa fa-heart faa-tada animated" aria-hidden="true"></i>`;
  },
  false
);

////////////////////////
// カウントアップ
////////////////////////
function countUp() {
  const d = new Date(Date.now() - startTime + stopTime);

  const m = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  const ms = String(d.getMilliseconds()).padStart(3, "0");

  timer.textContent = `${m}:${s}.${ms}`;

  timeoutid = setTimeout(() => {
    countUp();
  }, 10);
}

// 初期 または Reset後
function setButtonStateInitial() {
  timer.classList.remove("timer-fontColor_hidden");
  timer.classList.remove("timer_appear");

  btn_start.classList.remove("js-inactive");
  btn_stop.classList.add("js-inactive");
  btn_reset.classList.add("js-inactive");

  btn_start.classList.remove("js-unclickable");
  btn_stop.classList.add("js-unclickable");
  btn_reset.classList.add("js-unclickable");
}

// 状態:タイマー動作中
function setButtonStateRunning() {
  timer.classList.add("timer-fontColor_hidden");

  btn_start.classList.add("js-inactive");
  btn_stop.classList.remove("js-inactive");
  btn_reset.classList.add("js-inactive");

  btn_start.classList.add("js-unclickable");
  btn_stop.classList.remove("js-unclickable");
  btn_reset.classList.add("js-unclickable");
}

// 状態:タイマー停止中
function setButtonStateStopped() {
  timer.classList.remove("timer-fontColor_hidden");
  timer.classList.add("timer_appear");

  btn_start.classList.add("js-inactive");
  btn_stop.classList.add("js-inactive");
  btn_reset.classList.remove("js-inactive");

  btn_start.classList.add("js-unclickable");
  btn_stop.classList.add("js-unclickable");
  btn_reset.classList.remove("js-unclickable");
}
