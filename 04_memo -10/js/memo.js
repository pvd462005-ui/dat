"use strict";

// 効果音
function playSound(type) {
  const sound = new Audio("sound/" + type + ".mp3");
  sound.play().catch(function () {});
}

// ページ全体が読み込まれたら実行するコード
document.addEventListener(
  "DOMContentLoaded",
  function () {
    // 1.localStorageが使えるか確認
    if (typeof localStorage === "undefined") {
      playSound("error");

      Swal.fire({
        title: "Memo app",
        html: "このブラウザはLocal Storage機能が実装されていません",
        type: "error",
        customClass: {
          popup: "popup-error",
        },
        allowOutsideClick: false,
      });
      return;
    } else {
      inquiryLocalStorage();
      saveLocalStorage();
      selectTable();
      deleteLocalStorage();
      allClearLocalStorage();
    }
  },
  false
);

// 2.localStorageへの保存（ほぞん）
function saveLocalStorage() {
  const save = document.getElementById("save");

  save.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      const key = document.getElementById("textKey").value;
      const value = document.getElementById("textMemo").value;

      // 値の入力チェック
      if (key === "" || value === "") {
        playSound("error");

        Swal.fire({
          title: "Memo app",
          html: "Key、Memoはいずれも必須です。",
          type: "error",
          customClass: {
            popup: "popup-error",
          },
          allowOutsideClick: false,
        });
        return;
      } else {
        // 確認（かくにん）ダイアログ
        playSound("question");

        let w_confirm = Swal.fire({
          title: "Memo app",
          text:
            "LocalStorageに「" +
            key +
            " " +
            value +
            "」を保存（save）しますか？",
          type: "question",
          customClass: {
            popup: "popup-question",
          },
          showCancelButton: true,
          allowOutsideClick: false,
        }).then(function (result) {
          // 確認ダイアログでOKを押されたとき、保存する
          if (result.value === true) {
            try {
              localStorage.setItem(key, value);
            } catch (e) {
              playSound("error");

              Swal.fire({
                title: "Memo app",
                html: "保存できませんでした。",
                type: "error",
                customClass: {
                  popup: "popup-error",
                },
                allowOutsideClick: false,
              });
              return;
            }

            inquiryLocalStorage();

            let w_msg =
              "LocalStorageに " +
              key +
              " " +
              value +
              " を保存（ほぞん）しました。";

            playSound("success");

            Swal.fire({
              title: "Memo app",
              text: w_msg,
              type: "success",
              customClass: {
                popup: "popup-success",
              },
              allowOutsideClick: false,
            });

            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}

// 3.localStorageの照会
function inquiryLocalStorage() {
  const list = document.getElementById("list");

  list.innerHTML = "";

  const w_length = localStorage.length;

  for (let i = 0; i < w_length; i++) {
    const w_key = localStorage.key(i);
    const w_value = localStorage.getItem(w_key);

    const tr = document.createElement("tr");

    const td1 = document.createElement("td");
    td1.innerHTML = "<input name='chkbox1' type='checkbox'>";

    const td2 = document.createElement("td");
    td2.textContent = w_key;

    const td3 = document.createElement("td");
    td3.textContent = w_value;

    // version-up5 A
    const td4 = document.createElement("td");

    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);

    // version-up5 B
    tr.appendChild(td4);

    // version-up5 C
    td4.innerHTML = "<img src='img/rice.png' class='trash' alt='削除'>";

    list.appendChild(tr);
  }

  // jQuery plugin tablesorter
  if (typeof jQuery !== "undefined" && jQuery.fn.tablesorter) {
    if (!$("#table1").data("tablesorter")) {
      $("#table1").tablesorter({
        sortList: [[1, 0]],
        headers: {
          0: { sorter: false },
          3: { sorter: false },
        },
      });
    }

    $("#table1").trigger("update");
  }
}

// 4.localStorageからすべて削除（さくじょ）
function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");

  allClear.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      playSound("question");

      let w_confirm = Swal.fire({
        title: "Memo app",
        html: "LocalStorageのデータをすべて削除（all clear）します。<br>よろしいですか？",
        type: "question",
        customClass: {
          popup: "popup-question",
        },
        showCancelButton: true,
        allowOutsideClick: false,
      }).then(function (result) {
        if (result.value === true) {
          localStorage.clear();

          inquiryLocalStorage();

          let w_msg = "LocalStorageのデータをすべて削除（all clear）しました。";

          playSound("delete");

          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            customClass: {
              popup: "popup-success",
            },
            allowOutsideClick: false,
          });

          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    },
    false
  );
}

// 5.データ選択（せんたく）
function selectTable() {
  const select = document.getElementById("select");

  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      selectCheckBox("select");
    },
    false
  );
}

// テーブルからデータ選択（せんたく）
function selectCheckBox(mode) {
  let w_sel = "0";
  let w_cnt = 0;
  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        const tr = chkbox1[i].closest("tr");

        w_textKey = tr.cells[1].textContent;
        w_textMemo = tr.cells[2].textContent;
      }

      w_cnt++;
    }
  }

  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = w_textMemo;

  if (mode === "select") {
    if (w_cnt === 1) {
      playSound("success");

      Swal.fire({
        title: "Memo app",
        text: "データを選択しました。",
        type: "info",
        customClass: {
          popup: "popup-info",
        },
        allowOutsideClick: false,
      });

      return w_cnt;
    } else {
      playSound("error");

      Swal.fire({
        title: "Memo app",
        html: "1つ選択（select）してください。",
        type: "error",
        customClass: {
          popup: "popup-error",
        },
        allowOutsideClick: false,
      });
    }
  } else if (mode === "del") {
    if (w_cnt >= 1) {
      return w_cnt;
    } else {
      playSound("error");

      Swal.fire({
        title: "Memo app",
        html: "1つ以上選択（select）してください。",
        type: "error",
        customClass: {
          popup: "popup-error",
        },
        allowOutsideClick: false,
      });
    }
  }

  return w_cnt;
}

// 7.localStorageから削除（さくじょ）
function deleteLocalStorage() {
  const del = document.getElementById("del");

  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");

      let w_cnt = selectCheckBox("del");

      if (w_cnt >= 1) {
        // 確認（かくにん）ダイアログ
        playSound("question");

        let w_confirm = Swal.fire({
          title: "Memo app",
          html:
            "LocalStorageから選択されている" +
            w_cnt +
            "件を削除（delete）しますか？",
          type: "question",
          customClass: {
            popup: "popup-question",
          },
          showCancelButton: true,
          allowOutsideClick: false,
        }).then(function (result) {
          // 確認ダイアログでOKを押されたとき、削除する
          if (result.value === true) {
            for (let i = 0; i < chkbox1.length; i++) {
              if (chkbox1[i].checked) {
                const tr = chkbox1[i].closest("tr");
                const key = tr.cells[1].textContent;

                localStorage.removeItem(key);
              }
            }

            inquiryLocalStorage();

            let w_msg =
              "LocalStorageから" + w_cnt + "件を削除（delete）しました。";

            playSound("delete");

            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              customClass: {
                popup: "popup-success",
              },
              allowOutsideClick: false,
            });

            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );

  // version-up5 add-str
  const table1 = document.getElementById("table1");

  table1.addEventListener(
    "click",
    function (e) {
      if (e.target.classList.contains("trash") === true) {
        let tr = e.target.parentNode.parentNode;
        let key = tr.cells[1].textContent;
        let value = tr.cells[2].textContent;

        // 確認（かくにん）ダイアログ
        playSound("question");

        let w_confirm = Swal.fire({
          title: "Memo app",
          text:
            "LocalStorageから「" +
            key +
            " " +
            value +
            "」を削除（delete）しますか？",
          type: "question",
          customClass: {
            popup: "popup-question",
          },
          showCancelButton: true,
          allowOutsideClick: false,
        }).then(function (result) {
          // 確認ダイアログでOKを押されたとき、削除する
          if (result.value === true) {
            localStorage.removeItem(key);

            inquiryLocalStorage();

            let w_msg =
              "LocalStorageから「" +
              key +
              " " +
              value +
              "」を削除（delete）しました。";

            playSound("delete");

            Swal.fire({
              title: "Memo app",
              text: w_msg,
              type: "success",
              customClass: {
                popup: "popup-success",
              },
              allowOutsideClick: false,
            });

            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
  // version-up5 add-end
}
