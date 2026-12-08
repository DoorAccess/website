"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

/* Count from `from` to `to` while the screen is active. */
function useCount(active: boolean, from: number, to: number, delay = 300, step = 140) {
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!active) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setN(from), 0));
    for (let v = from + 1; v <= to; v++) {
      timers.push(setTimeout(() => setN(v), delay + (v - from) * step));
    }
    return () => timers.forEach(clearTimeout);
  }, [active, from, to, delay, step]);
  return n;
}

function useAfter(active: boolean, ms: number) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!active) return;
    const reset = setTimeout(() => setDone(false), 0);
    const t = setTimeout(() => setDone(true), ms);
    return () => {
      clearTimeout(reset);
      clearTimeout(t);
    };
  }, [active, ms]);
  return done;
}

function Dashes({ inCount, out }: { inCount: number; out: number }) {
  return (
    <div className="dashes">
      {Array.from({ length: 10 }, (_, i) => (
        <i key={i} className={i < inCount ? "in" : i < inCount + out ? "out" : ""} />
      ))}
    </div>
  );
}

function FaceArt({ tone = "blush" }: { tone?: "blush" | "lemon" }) {
  const skin = tone === "blush" ? "#E9C2B4" : "#E7CFA6";
  return (
    <svg viewBox="0 0 120 140" className="face-art" aria-hidden="true">
      <ellipse cx="60" cy="58" rx="27" ry="32" fill={skin} />
      <path d="M33 52c0-22 12-34 28-34s27 12 27 32c-6-9-17-15-28-15-11 0-20 7-27 17Z" fill="#3B3431" />
      <path d="M14 140c2-27 20-40 46-40s44 13 46 40Z" fill={tone === "blush" ? "#CFE0EA" : "#D5E5C9"} />
      <circle cx="50" cy="60" r="2.2" fill="#3B3431" />
      <circle cx="70" cy="60" r="2.2" fill="#3B3431" />
      <path d="M53 74c4 3 10 3 14 0" stroke="#3B3431" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* 0. Home: the app's dashboard */
function HomeScreen({ active }: { active: boolean }) {
  const n = useCount(active, 0, 7, 350, 120);
  return (
    <>
      <div className="d-top">
        <span className="d-org"><span className="dot pista" />RM Office</span>
        <span className="av b sm">R</span>
      </div>
      <div className="d-hello">Good morning, Rajal</div>
      <div className="hero-num"><b>{n}</b><span>of 10</span></div>
      <div className="d-caption">people are in the office</div>
      <Dashes inCount={n} out={n === 7 ? 2 : 0} />
      <div className="d-trio"><div><b>7</b>In</div><div><b>2</b>Out</div><div><b>1</b>Not yet</div></div>
      <div className="lbl mt-l">Latest</div>
      <div className="p rv d2"><span>Riya Shah</span><span className="tm"><i className="dot pista" />In · 9:12</span></div>
      <div className="p rv d3"><span>Rajal Modhvadiya</span><span className="tm"><i className="dot blush" />Out · 11:05</span></div>
      <div className="p rv d4"><span>Simran Karangiya</span><span className="tm"><i className="dot grey" />Not yet</span></div>
      <nav className="app-tabs">
        <span className="on"><Icon name="home" /></span>
        <span><Icon name="door" /></span>
        <span><Icon name="users" /></span>
        <span><Icon name="sliders" /></span>
      </nav>
    </>
  );
}

/* 1. The problem: a staff group chat */
function ProblemScreen() {
  return (
    <>
      <div className="chat-h">
        <div className="g"><Icon name="building" size={18} /></div>
        <div><b>Office Staff</b><small>24 members</small></div>
      </div>
      <div className="msgs">
        <div className="msg sys rv">Today · 9:04 am</div>
        <div className="msg rv d1"><div className="who c-powder">Karan</div>Bhai mark me present, 10 min mein pahunch raha 🙏<div className="tm">9:04</div></div>
        <div className="msg rv d2"><div className="who c-lemon">Priya</div>Register is with security and he is on leave 😩<div className="tm">9:07</div></div>
        <div className="msg rv d3"><div className="who c-pista">Security</div>Who has the back door key?? Delivery waiting<div className="tm">9:11</div></div>
        <div className="msg me rv d4">Can someone tell me who is actually in office today?<div className="tm">9:15</div></div>
        <div className="typing rv d5"><i /><i /><i /></div>
      </div>
    </>
  );
}

/* 2. Setup: org tree */
function SetupScreen() {
  return (
    <>
      <div className="s-title">Offices &amp; <b>doors</b></div>
      <div className="s-sub">RM organisation</div>
      <div className="trio"><div><b>2</b>Offices</div><div><b>3</b>Doors</div><div><b>3</b>Devices</div></div>
      <div className="tree">
        <div className="tnode rv"><div className="ic ink"><Icon name="org" size={16} /></div><div><div className="t">RM</div><div className="s">Organisation</div></div></div>
        <div className="tnode lvl1 rv d1"><div className="ic powder"><Icon name="building" size={16} /></div><div><div className="t">RM-office, Panaji</div><div className="s">2 doors</div></div></div>
        <div className="tnode lvl2 rv d2"><div className="ic blush"><Icon name="door" size={16} /></div><div><div className="t">Main door</div><div className="s"><span className="dot pista" />Tablet online</div></div></div>
        <div className="tnode lvl2 rv d3"><div className="ic blush"><Icon name="door" size={16} /></div><div><div className="t">Back door</div><div className="s"><span className="dot pista" />Tablet online</div></div></div>
        <div className="tnode lvl1 rv d4"><div className="ic powder"><Icon name="building" size={16} /></div><div><div className="t">RM-studio, Margao</div><div className="s">1 door</div></div></div>
      </div>
      <div className="toast rv d6"><Icon name="check" size={16} />Office ready · 8 min 40 s</div>
    </>
  );
}

/* 3. Team: enrol a face */
function EnrolScreen({ active }: { active: boolean }) {
  const done = useAfter(active, 2100);
  return (
    <>
      <div className="s-title">Add <b>person</b></div>
      <div className="s-sub">Main door tablet</div>
      <div className="fld rv"><label>Name</label><div>Riya Shah</div></div>
      <div className="fld rv d1"><label>Employee code</label><div>EMP-1042</div></div>
      <div className={`enrol ${done ? "done" : ""}`}>
        <svg className="enrol-ring" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="92" fill="none" stroke="#ECE8E1" strokeWidth="4" />
          <circle className="arc" cx="100" cy="100" r="92" fill="none" stroke="#5C8A4B" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <div className="enrol-face"><FaceArt tone="lemon" /><span className="scanline" /></div>
      </div>
      <div className="enrol-state">{done ? "Face captured" : "Turn your head slowly"}</div>
      <div className={`toast pop ${done ? "show" : ""}`}><Icon name="check" size={16} />Riya is enrolled. Her face is her key.</div>
    </>
  );
}

/* 4. Door tablet: face check-in and unlock */
function CheckInScreen({ active }: { active: boolean }) {
  const done = useAfter(active, 1900);
  return (
    <div className={`kiosk ${done ? "done" : ""}`}>
      <div className="k-top">
        <span><span className="dot pista live" />Main door</span>
        <span className="k-term">Tablet 01</span>
      </div>
      <div className="cam">
        <FaceArt />
        <span className="br tl" /><span className="br tr" /><span className="br bl" /><span className="br bt" />
        <span className="scanline" />
        <span className="cam-tag">{done ? "Riya Shah · 99% match" : "Look at the camera"}</span>
      </div>
      <div className="unlock">
        <div className="u-ic"><Icon name="unlock" size={26} strokeWidth={2} /></div>
        <div className="u-title">Door unlocked</div>
        <div className="u-sub">Welcome, Riya · clocked in 9:12 am</div>
        <div className="u-chips"><span><Icon name="shield" size={13} />Live face</span><span><Icon name="check" size={13} />99% match</span></div>
        <div className="relock"><span>Relocking in 5 s</span><i /></div>
      </div>
    </div>
  );
}

/* 5. Live dashboard */
function LiveScreen({ active }: { active: boolean }) {
  const n = useCount(active, 7, 8, 1300, 100);
  const arrived = n === 8;
  return (
    <>
      <div className={`live-toast ${arrived ? "show" : ""}`}><span className="av g xs">RS</span><div><b>Riya Shah checked in</b><small>Main door · just now</small></div></div>
      <div className="d-top">
        <span className="d-org"><span className="dot pista" />RM Office</span>
        <span className="av b sm">R</span>
      </div>
      <div className="d-hello">Good morning, Rajal</div>
      <div className="hero-num"><b>{n}</b><span>of 10</span></div>
      <div className="d-caption">people are in the office</div>
      <Dashes inCount={n} out={1} />
      <div className="d-trio"><div><b>{n}</b>In</div><div><b>1</b>Out</div><div><b>1</b>Not yet</div></div>
      <div className="lbl mt-l">Latest</div>
      <div className={`p ${arrived ? "fresh" : ""}`}><span>Riya Shah</span><span className="tm"><i className="dot pista" />In · 9:12</span></div>
      <div className="p"><span>Rajal Modhvadiya</span><span className="tm"><i className="dot blush" />Out · 11:05</span></div>
      <div className="p"><span>Simran Karangiya</span><span className="tm"><i className="dot grey" />Not yet</span></div>
      <nav className="app-tabs">
        <span className="on"><Icon name="home" /></span>
        <span><Icon name="door" /></span>
        <span><Icon name="users" /></span>
        <span><Icon name="sliders" /></span>
      </nav>
    </>
  );
}

export function Screen({ index, active }: { index: number; active: boolean }) {
  switch (index) {
    case 0: return <HomeScreen active={active} />;
    case 1: return <ProblemScreen />;
    case 2: return <SetupScreen />;
    case 3: return <EnrolScreen active={active} />;
    case 4: return <CheckInScreen active={active} />;
    default: return <LiveScreen active={active} />;
  }
}
