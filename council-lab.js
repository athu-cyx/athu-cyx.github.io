(() => {
  "use strict";
  const pins = new Set(),
    store = "council.briefs.v1";
  const preset = [
    [
      "Tell the truth",
      "Withhold",
      ["Honesty", 35, 10, 4],
      ["Safety", 45, 3, 9],
      ["Trust", 20, 8, 6],
    ],
    [
      "Show steps",
      "Hint first",
      ["Speed", 30, 9, 5],
      ["Recall", 45, 5, 9],
      ["Access", 25, 9, 7],
    ],
    [
      "Pilot now",
      "Build more",
      ["Learning", 40, 9, 5],
      ["Coverage", 30, 5, 9],
      ["Low cost", 30, 8, 4],
    ],
    [
      "Auto merge",
      "Peer review",
      ["Speed", 35, 10, 5],
      ["Safety", 50, 4, 9],
      ["Low effort", 15, 9, 4],
    ],
    [
      "Option A",
      "Option B",
      ["Benefit", 40, 8, 6],
      ["Feasibility", 35, 6, 8],
      ["Safety", 25, 7, 7],
    ],
  ];
  let topic, rows, result;
  const input = (e, label, fn) => {
    e.setAttribute("aria-label", label);
    e.oninput = fn;
  };
  function reset() {
    topic = sample();
    const [a, b, ...rest] = preset[topic] || preset[4];
    $("optA").value = a;
    $("optB").value = b;
    rows = rest.map((x) => x.slice());
    draw();
  }
  function draw() {
    $("criteria").replaceChildren();
    rows.forEach((r, i) => {
      const box = el($("criteria"), "div");
      box.className = "matrixRow";
      const left = el(box, "div"),
        name = el(left, "input");
      name.value = r[0];
      name.maxLength = 36;
      input(name, "Criterion " + (i + 1), () => {
        r[0] = name.value;
        calc();
      });
      const group = el(left, "div");
      group.className = "weight";
      const range = el(group, "input");
      range.type = "range";
      range.min = 0;
      range.max = 100;
      range.value = r[1];
      const v = el(group, "output", r[1]);
      input(range, "Weight " + (i + 1), () => {
        v.textContent = r[1] = +range.value;
        calc();
      });
      const del = el(group, "button", "×");
      del.disabled = rows.length === 1;
      del.setAttribute("aria-label", "Remove criterion " + (i + 1));
      del.onclick = () => {
        rows.splice(i, 1);
        draw();
      };
      for (let j = 2; j <= 3; j++) {
        const s = el(box, "select");
        for (let k = 1; k <= 10; k++) s.add(new Option(k, k));
        s.value = r[j];
        input(
          s,
          "Option " + (j === 2 ? "A" : "B") + " score " + (i + 1),
          () => {
            r[j] = +s.value;
            calc();
          },
        );
      }
    });
    $("another").disabled = rows.length >= 8;
    calc();
  }
  function calc() {
    const opts = [
      $("optA").value.trim() || "Option A",
      $("optB").value.trim() || "Option B",
    ];
    const sum = rows.reduce((s, r) => s + r[1], 0);
    const scores = [2, 3].map((j) =>
      sum ? rows.reduce((s, r) => s + r[1] * r[j], 0) / sum : 0,
    );
    const gap = +(scores[0] - scores[1]).toFixed(2);
    const label = !sum
      ? "Set a priority"
      : !gap
        ? "Even split"
        : opts[gap > 0 ? 0 : 1] + " leads";
    $("winner").textContent = label;
    $("margin").textContent = sum ? Math.abs(gap).toFixed(2) : "—";
    for (const [i, id] of ["scoreA", "scoreB"].entries())
      $(id).textContent = sum ? scores[i].toFixed(2) : "—";
    document
      .querySelector(".dial")
      .style.setProperty(
        "--p",
        100 * (scores[0] / (scores[0] + scores[1]) || 0.5) + "%",
      );
    const swing = rows.find(
      (r) =>
        sum > r[1] &&
        gap * ((scores[0] - scores[1]) * sum - r[1] * (r[2] - r[3])) < -1e-8,
    );
    $("stress").textContent = !sum
      ? "Give at least one factor a positive weight."
      : !gap
        ? "Both options have the same weighted score."
        : swing
          ? "Remove “" + (swing[0] || "Untitled") + "” and the lead reverses."
          : "Removing any one weighted factor does not reverse the lead.";
    $("challenge").disabled = !sum || busy || editing || hands || !!rec;
    result = {
      opts,
      scores: scores.map((n) => +n.toFixed(2)),
      label,
      rows,
      stress: $("stress").textContent,
    };
  }
  $("optA").oninput = $("optB").oninput = calc;
  $("another").onclick = () => {
    rows.push(["New factor", 20, 5, 5]);
    draw();
    $("criteria").lastChild.querySelector("input").select();
  };
  $("defaults").onclick = reset;
  $("challenge").onclick = () => {
    const prompt =
      "Challenge my assumptions. " +
      result.label +
      ". Ratings out of 10, higher is better. " +
      JSON.stringify(result);
    if (records.length) {
      $("type").click();
      $("point").value = prompt.slice(0, 1600);
      $("point").focus();
    } else {
      $("q").value = prompt.slice(0, 2500);
      $("q").style.height = "auto";
      $("q").style.height = Math.min(170, $("q").scrollHeight) + "px";
      $("q").focus();
      $("run").textContent = token ? "Start round →" : "Connect free AI ↗";
      status("Review before sending. Live AI requires a key.");
    }
  };
  const who = (i) => names[i] || "You";
  function filter() {
    let n = 0;
    Array.from($("results").children).forEach((row, k) => {
      const [i, txt, , phase] = records[k];
      row.hidden = !!(
        ($("filter").value && who(i) !== $("filter").value) ||
        ($("pinned").ariaPressed === "true" && !pins.has(k)) ||
        !(txt + " " + phase)
          .toLowerCase()
          .includes($("search").value.toLowerCase())
      );
      if (!row.hidden) n++;
    });
    $("matches").textContent = n + " / " + records.length;
    jumpLog.disabled = !n;
  }
  $("pinned").onclick = () => {
    $("pinned").ariaPressed = String($("pinned").ariaPressed !== "true");
    filter();
  };
  $("search").oninput = $("filter").onchange = filter;
  function quotes() {
    $("quotes").replaceChildren();
    pins.forEach((k) => {
      const [i, txt] = records[k];
      const item = el($("quotes"), "blockquote", txt);
      item.style.borderColor = ink[i] || "#8fc";
      el(item, "cite", who(i) + " · Turn " + (k + 1));
    });
  }
  window.addPin = (row, k) => {
    const pin = el(row.lastElementChild, "button", "＋ Pin to lab");
    pin.className = "pin8";
    pin.ariaPressed = "false";
    pin.onclick = () => {
      if (pins.has(k)) pins.delete(k);
      else pins.add(k);
      pin.ariaPressed = String(pins.has(k));
      pin.textContent = pins.has(k) ? "✓ Pinned" : "＋ Pin to lab";
      quotes();
      filter();
    };
    filter();
  };
  window.clearLab = () => {
    pins.clear();
    quotes();
    $("search").value = $("filter").value = "";
    $("pinned").ariaPressed = "false";
    if (
      topic !== sample() &&
      !$("q").value.startsWith("Challenge my assumptions.")
    ) {
      reset();
      $("reason").value = "";
    }
  };
  window.paintLab = calc;
  function snapshot() {
    return {
      schema: 1,
      at: new Date().toISOString(),
      question: $("q").value,
      mode: token ? "Connected" : "Demo / local",
      ...result,
      decision: $("reason").value,
      turns: records.map(([i, text, file, phase], k) => ({
        speaker: who(i),
        phase,
        text,
        pinned: pins.has(k),
        model: file == null && i !== 3 ? models[i] : undefined,
      })),
    };
  }
  function download(x, json = false) {
    const text = json
      ? JSON.stringify(x, null, 2)
      : [
          "COUNCIL   /   " + x.at,
          x.question,
          x.mode,
          x.label,
          x.opts.map((o, i) => o + "  " + x.scores[i]).join("   ·   "),
          "Criterion  /  Weight  /  A  /  B",
          ...x.rows.map((r) => r.join("  /  ")),
          x.stress,
          "Decision: " + x.decision,
          "TRANSCRIPT",
          ...x.turns.map(
            (t) =>
              (t.pinned ? "★ " : "") +
              t.phase +
              " — " +
              t.speaker +
              " " +
              (t.model || "") +
              "\n" +
              t.text,
          ),
        ].join("\n\n");
    const a = document.createElement("a");
    a.download = "Council-" + x.at.slice(0, 10) + (json ? ".json" : ".txt");
    a.href = URL.createObjectURL(
      new Blob([text], {
        type: json ? "application/json" : "text/plain;charset=utf-8",
      }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2500);
  }
  $("brief").onclick = () => download(snapshot());
  $("json").onclick = () => download(snapshot(), true);
  function read() {
    return JSON.parse(localStorage.getItem(store) || "[]");
  }
  function archive() {
    const root = $("archive");
    root.replaceChildren();
    try {
      const list = read();
      if (!list.length) el(root, "p", "No saved briefs on this device yet.");
      for (const x of list) {
        const detail = el(root, "details");
        el(
          detail,
          "summary",
          (x.question || "Untitled") + " · " + new Date(x.at).toLocaleString(),
        );
        el(
          detail,
          "p",
          x.label + " · " + x.scores.join(" / ") + " — " + x.decision,
        );
        for (const t of x.turns)
          el(detail, "p", (t.pinned ? "★ " : "") + t.speaker + " · " + t.text);
        el(detail, "button", "Export ↓").onclick = () => download(x);
        el(detail, "button", "Delete").onclick = () => {
          if (confirm("Delete this saved brief from this device?")) {
            localStorage.setItem(
              store,
              JSON.stringify(read().filter((y) => y.at !== x.at)),
            );
            archive();
          }
        };
      }
    } catch {
      el(root, "p", "Storage unavailable. Export a brief instead.");
    }
  }
  $("remember").onclick = () => {
    try {
      localStorage.setItem(store, JSON.stringify([snapshot(), ...read()]));
      $("savedStatus").textContent = "Saved on this device.";
      archive();
    } catch {
      $("savedStatus").textContent =
        "Could not save locally. Export the brief instead.";
    }
  };
  reset();
  archive();
})();
