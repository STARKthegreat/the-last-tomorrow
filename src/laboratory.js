import * as T from "three";
import { labWorld, stations } from "./lab-world.js";

export function createLab({ panel, caption, tone, facts, clear }) {
  const world = labWorld();
  const state = {
    open: false,
    archive: false,
    ledger: false,
    radio: false,
    cutoff: false,
    loan: false,
    progress: 0,
    mistakes: 0,
    success: false,
    warned: false,
    taps: 0,
    ended: false,
  };
  let x = 0,
    d = -1.6,
    t = 0,
    landing = 2,
    action = null;
  const idle = () => {};
  const entries = Object.fromEntries(stations.map((s) => [s[0], s]));
  const order = ["generator", "observation", "core"];
  const record = (text) => {
    if (!facts.includes(text)) facts.push(text);
  };
  const proof = () => state.archive && state.ledger;
  const signal = () => {
    tone(440, 0.09);
    tone(440, 0.09, 0.24);
  };
  function recover() {
    x = 0;
    // A pause in the lift must not skip the meeting or strand Eli outside.
    if (!state.open) {
      d = -1.6;
      landing = 2;
      clear();
      return;
    }
    d = 1.7;
    landing = 0;
    clear();
    if (!state.success) state.progress = 0;
    caption("P-3 · Inner airlock · Evidence retained");
  }
  function meeting() {
    panel(
      "P-3   /   Inner airlock",
      "Leave it open.",
      "The latch clicks. Eli backs away, the board between them.\n\nMicheal   “The air in the hall—”\nEli   “I’ve got a mask.”\n\nThe professor steps away from the switch.",
      {
        "Wait for him to open it": () => {
          state.open = true;
          tone(154, 0.38);
          record("Micheal knew Mum. He never checked where her bus went.");
          caption("Inner door open. The outer seal is holding.", 4);
        },
      },
    );
  }
  function ask() {
    const answer = (title, body) => () =>
      panel("Professor Micheal", title, body, {
        "Ask another question": ask,
        "Step away": idle,
      });
    panel(
      "Professor Micheal",
      "You knew my mum.",
      "“She taught me to read her maps. I told her that bus went to a shelter.”\n\nEli   “Did it?”\nMicheal   “I never checked.”",
      {
        "Where is she?": answer(
          "The dispatch archive",
          "“The recorder stores the last shift. You can hear it yourself. I’ll turn away.”",
        ),
        "Who signed this?": answer(
          "Authorisation",
          "“I designed the system that cleared the buses. Look at the dates on those two sheets.”",
        ),
        "Why my cell?": answer(
          "One test",
          "“The ring can trace that dispatch number back to the original entry. I have enough power for the radio or the ring. I can’t run both.”",
        ),
        "Step away": idle,
      },
    );
  }
  function evidence(key) {
    const audio = key === "archive";
    if (audio) tone(540, 0.14);
    panel(
      audio
        ? "Saved audio   /   Yesterday   /   04 s"
        : "Eden   /   Two signed entries",
      audio ? "The blue pencil" : "The second signature",
      audio
        ? "Nia   “Mum, pass me the blue pencil.”\n\nFour seconds. Yesterday they were together. The recording carries no location."
        : "08:12    Public research grant suspended\n17:46    Private power transfer approved\n\nBoth bear Professor Micheal’s signature.\n\nMicheal   “I signed the first one.”",
      {
        [state[key] ? "Close" : "Save a copy"]: () => {
          state[key] = true;
          record(
            audio
              ? "Yesterday Nia was with Mum. The recording gives no location."
              : "Micheal’s signature is on both the cancellation and the later private transfer.",
          );
          caption(
            proof()
              ? "Both records copied. Ask for power on the rooftop channel."
              : "Copy the other record before agreeing to anything.",
          );
        },
        ...(audio ? { "Replay recording": () => evidence(key) } : {}),
      },
    );
  }
  function ending() {
    panel(
      "The Last Tomorrow   /   Chapter 1 complete",
      "The Signal",
      "Two taps come back through the static.\n\nRehema   “I hear you.”\n\nEli   “Could you leave that bed made up tonight?”",
      {
        "Replay transmission": () => transmission(true),
        "Read both records": () =>
          panel(
            "Notebook   /   Saved evidence",
            "What Eli kept",
            facts.slice(-6).join("\n\n"),
            { Back: ending },
          ),
        "Return to lab": idle,
        "New run": () =>
          panel(
            "Start over",
            "Clear this session?",
            "Your notes and checkpoints will be lost.",
            { Cancel: ending, Restart: () => location.reload() },
          ),
      },
    );
  }
  function transmission(replay = false) {
    tone(170, 0.25);
    panel(
      replay ? "Replay   /   Undated signal" : "Temporal anchor   /   2026",
      "“Don’t get on the bus.”",
      "An undated transmission cuts across the signal. The voice on Nia’s handheld is Eli’s own.\n\nHe throws the cutoff. The ring falls silent. Nobody crosses.",
      replay
        ? { Back: ending }
        : {
            "Call home": () =>
              caption("Use the repeater. Two taps mean I hear you."),
          },
    );
  }
  function radio() {
    if (state.ended) return ending();
    if (state.warned) {
      const send = () => {
        signal();
        tone(680, 0.09, 0.85);
        tone(680, 0.09, 1.1);
        state.taps = 2;
        state.ended = true;
        record("Rehema answered twice. Tonight I’m staying across the gap.");
        ending();
      };
      if (state.taps === 1) {
        send();
        return;
      }
      panel(
        "Rooftop channel   /   Live",
        "Call Rehema",
        "The handset is still warm. No words come.",
        {
          "Tap once": () => {
            tone(440, 0.09);
            state.taps = 1;
            caption("One more tap.");
          },
          "Send two taps": send,
        },
      );
      return;
    }
    if (!proof()) return caption("Check both dispatch records first.");
    if (state.radio)
      return caption("Rooftop channel open. The emergency pack is in use.");
    panel(
      "One emergency pack",
      "The roof comes first.",
      "Eli   “Use it for the repeater.”\n\nMicheal looks at the ring, then plugs his emergency pack into the rooftop channel. The salvaged cell stays in Eli’s hand.",
      {
        "Test the channel": () => {
          state.radio = true;
          signal();
          record(
            "The emergency pack powers Rehema’s channel. The salvaged cell is separate.",
          );
          caption("Rehema · Live   “Eli? Loud and clear. I’m right here.”", 7);
        },
      },
    );
  }
  function cutoff() {
    if (state.success)
      return caption("Ring isolated. The cell is back in your pack.");
    if (state.loan) {
      state.loan = false;
      state.progress = 0;
      tone(120, 0.25);
      caption("Power cut. Cell recovered. Repeater still online.");
      return;
    }
    if (!state.radio) return caption("Restore the rooftop channel first.");
    if (!state.cutoff) {
      state.cutoff = true;
      tone(155, 0.35);
      record("I tested the cutoff before lending the cell.");
      return caption(
        "Cutoff tested. Eli controls the switch. Use the socket here to decide.",
        6,
      );
    }
    panel(
      "Test socket   /   Cutoff verified",
      "One test. Nobody crosses.",
      "Eli keeps the archive copy. The cell goes into the socket for one low-power test. Pull the cutoff at any time to take it back.",
      {
        "Keep the cell": () =>
          caption("Cell retained. You can walk back into the hall."),
        "Lend cell for one test": () => {
          state.loan = true;
          state.progress = 0;
          tone(310);
          caption("Follow the pulse counts from lowest to highest.");
        },
      },
    );
  }
  function pulse(key) {
    const i = order.indexOf(key),
      station = entries[key][3],
      count = i + 1;
    if (state.success)
      return caption("Test complete. The stations are locked.");
    if (!state.loan)
      return caption("Socket empty. The cutoff is beside the repeater.");
    const sound = (slow) => {
      for (let j = 0; j < count; j++)
        tone([165, 330, 660][i], 0.18, j * (slow ? 0.65 : 0.29));
    };
    sound(false);
    panel(
      "Temporal ring   /   " + state.progress + " of 3",
      station,
      [
        "One low pulse   ▮",
        "Two middle tones   ▮ ▮",
        "Three high tones   ▮ ▮ ▮",
      ][i] + "\n\nActivate the three stations in ascending order.",
      {
        "Activate station": () => {
          if (i !== state.progress) {
            state.progress = 0;
            state.mistakes++;
            caption("Wrong order. Pulses reset. Cell still connected.");
            if (state.mistakes >= 2)
              panel(
                "Optional assistance",
                "Count the bars",
                "1   Generator\n2   Observation\n3   Core",
                {
                  "Slow replay": () => {
                    sound(true);
                    caption(count + " · " + station, 4);
                  },
                  Close: idle,
                },
              );
            return;
          }
          state.progress++;
          if (state.progress === 3) {
            state.loan = false;
            state.success = true;
            record(
              "Anchor 2026. My own voice warned me about the bus. The cell is back in my pack.",
            );
            caption("2026 · An undated signal interrupts the test.", 5);
            delay = 2;
          } else
            caption(
              state.progress === 1
                ? "The cable lights toward observation."
                : "The shutters open. The core is ready.",
            );
        },
        "Replay clue": () => pulse(key),
        Back: idle,
      },
    );
  }
  let delay = 0;
  const actions = {
    archive: () => evidence("archive"),
    ledger: () => evidence("ledger"),
    micheal: ask,
    radio,
    cutoff,
    generator: () => pulse("generator"),
    observation: () => pulse("observation"),
    core: () => pulse("core"),
  };
  function tick(dt, { f, h, yaw, sprint }) {
    t += dt;
    if (landing > 0) {
      landing = Math.max(0, landing - dt);
      if (!landing) meeting();
      return;
    }
    if (delay > 0) {
      delay = Math.max(0, delay - dt);
      if (!delay) {
        state.warned = true;
        transmission();
      }
      return;
    }
    const speed = (sprint ? 5.2 : 3.2) / Math.max(1, Math.hypot(f, h));
    const dx = (Math.sin(yaw) * f + Math.cos(yaw) * h) * speed * dt;
    const dd = (Math.cos(yaw) * f - Math.sin(yaw) * h) * speed * dt;
    const clearAt = (a, b) =>
      !stations.some(([k, u, v]) =>
        k === "micheal"
          ? Math.hypot(a - u, b - v) < 0.67
          : Math.abs(a - u) < 1.21 && Math.abs(b - v) < 0.81,
      );
    const nx = T.MathUtils.clamp(x + dx, -4.05, 4.05),
      nd = T.MathUtils.clamp(d + dd, -2.9, 13.57);
    if (clearAt(nx, d) && !(d < 1.25 && Math.abs(nx) > 1.43)) x = nx;
    if (clearAt(x, nd) && !(nd < 1.25 && Math.abs(x) > 1.43)) d = nd;
    world.eli.pose(dt, t, Math.hypot(dx, dd) / dt, false, true, f);
  }
  function draw({ camera, renderer, third, yaw, pitch }) {
    let goal, target;
    if (landing) goal = "Descending to pump research";
    else if (d < 0.7 && state.open) goal = "Walk through the open airlock";
    else if (state.ended) goal = "Chapter complete · Replay at the repeater";
    else if (state.success) {
      goal = state.warned
        ? "Call Rehema on the repeater"
        : "2026 · Signal intercepted";
      target = "radio";
    } else if (!proof()) {
      target = state.archive ? "ledger" : "archive";
      goal = "Copy both records · Dispatch and ledger";
    } else if (!state.radio) {
      target = "radio";
      goal = "Power the rooftop repeater";
    } else if (!state.cutoff) {
      target = "cutoff";
      goal = "Test the emergency cutoff";
    } else if (!state.loan) {
      target = "cutoff";
      goal = "Decide whether to lend the cell";
    } else goal = "Match pulse counts · " + state.progress + " / 3";
    if (target && !delay) {
      const [, tx, td] = entries[target];
      const dx = tx - x,
        dd = td - d;
      const dist = Math.hypot(dx, dd);
      if (dist > 2) {
        const bearing = Math.atan2(dx, dd) - yaw;
        goal +=
          " · " +
          (Math.cos(bearing) < -0.4
            ? "Behind you"
            : Math.abs(Math.sin(bearing)) < 0.25
              ? "Ahead"
              : Math.sin(bearing) > 0
                ? "Right"
                : "Left") +
          " " +
          Math.ceil(dist) +
          " m";
      }
    }
    world.animate(state, t, x, d, entries[target]);
    world.eli.visible = third && !landing;
    world.eli.position.set(x, 0, -d);
    world.eli.rotation.y = -yaw;
    camera.position.set(x, 1.5 + landing * 1.25, -d);
    if (third && !landing) {
      const dist = Math.min(2.6, 3.65 + d);
      camera.position.x = T.MathUtils.clamp(
        x - Math.sin(yaw) * dist,
        -4.24,
        4.24,
      );
      camera.position.z = T.MathUtils.clamp(
        -d + Math.cos(yaw) * dist,
        -13.92,
        3.68,
      );
      camera.position.y += 0.86;
    }
    camera.rotation.set(
      pitch - (third && !landing ? 0.185 : 0),
      -yaw,
      0,
      "YXZ",
    );
    renderer.render(world.scene, camera);
    const nearby = stations
      .map(([k, u, v]) => [k, Math.hypot(x - u, d - v)])
      .filter(([, r]) => r <= 2)
      .sort((a, b) => a[1] - b[1]);
    const key = nearby[0]?.[0];
    action = state.open && !delay ? actions[key] : null;
    const labels = {
      micheal: "Question Micheal",
      archive: "Play recording",
      ledger: "Compare signatures",
      radio: state.ended
        ? "Review ending"
        : state.warned
          ? state.taps
            ? "Tap again"
            : "Call home"
          : "Check repeater",
      cutoff: state.success
        ? "Check cutoff"
        : state.loan
          ? "Cut power"
          : state.cutoff
            ? "Inspect socket"
            : "Test cutoff",
    };
    return {
      area: "P-3 Laboratory",
      mission: state.ended
        ? "The Signal · Chapter complete"
        : state.success
          ? "Call home"
          : state.loan
            ? "Trace the first entry"
            : "Find out where Mum’s bus went",
      goal,
      label: action ? labels[key] || entries[key][3] : "",
      save: 3,
      air: 100,
      threat: "",
      inventory:
        (state.loan ? "Cell in socket" : "Cell in pack") +
        (state.radio ? " · Radio live" : ""),
    };
  }
  return {
    draw,
    tick,
    recover,
    use() {
      const fn = action;
      action = null;
      fn?.();
    },
    throwStone() {},
  };
}
