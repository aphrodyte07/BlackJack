import React, { useState, useEffect } from 'react';
import { 
  Coins, Volume2, VolumeX, RotateCcw, Play, Hand, Plus, 
  TrendingUp, Shield, Info, Trophy, Check, X 
} from 'lucide-react';

// Web Audio API Synthesizer for Retro Arcade Sounds
let audioCtx = null;

const getAudioContext = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

const playSound = {
  bet: () => {
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) { console.log(e); }
  },
  clear: () => {
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(150, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) { console.log(e); }
  },
  deal: () => {
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (e) { console.log(e); }
  },
  hit: () => {
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) { console.log(e); }
  },
  stand: () => {
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) { console.log(e); }
  },
  win: () => {
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now + index * 0.08);
        gain.gain.setValueAtTime(0.05, now + index * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.005, now + index * 0.08 + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + index * 0.08);
        osc.stop(now + index * 0.08 + 0.15);
      });
    } catch (e) { console.log(e); }
  },
  lose: () => {
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      [392.00, 349.23, 311.13, 261.63].forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + index * 0.1);
        gain.gain.setValueAtTime(0.06, now + index * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.005, now + index * 0.1 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + index * 0.1);
        osc.stop(now + index * 0.1 + 0.25);
      });
    } catch (e) { console.log(e); }
  },
  push: () => {
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      [440.00, 440.00].forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + index * 0.12);
        gain.gain.setValueAtTime(0.08, now + index * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.01, now + index * 0.12 + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + index * 0.12);
        osc.stop(now + index * 0.12 + 0.15);
      });
    } catch (e) { console.log(e); }
  },
  bust: () => {
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(120, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(80, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (e) { console.log(e); }
  },
  insurance: () => {
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.setValueAtTime(700, ctx.currentTime + 0.08);
      osc.frequency.setValueAtTime(800, ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch (e) { console.log(e); }
  }
};

// Deck Helpers
const createDeck = () => {
  const suits = ['S', 'H', 'D', 'C'];
  const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const newDeck = [];
  // Use a standard 8-deck shoe for authentic card probabilities
  for (let i = 0; i < 8; i++) {
    for (const suit of suits) {
      for (const rank of ranks) {
        newDeck.push({ suit, rank, id: `${i}-${suit}-${rank}` });
      }
    }
  }
  return shuffle(newDeck);
};

const shuffle = (array) => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// Card Component (Aspect ratio w-16 h-24 / w-20 h-28 / w-24 h-36 responsive, Corner fixes, question back)
const CardComponent = ({ card, hidden, index }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  // Card container sizing classes (representing aspect ratio w-20 h-30 on mobile, sm:w-[88px] sm:h-[132px], md:w-24 md:h-[144px] responsive)
  const containerClasses = `w-20 h-[120px] sm:w-[88px] sm:h-[132px] md:w-24 md:h-[144px] shrink-0 relative transition-all duration-300 ease-out ${
    visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'
  }`;

  if (hidden) {
    return (
      <div className={containerClasses}>
        {/* Card Back: Hot Pink background, geometric lines, white circle containing a giant black question mark */}
        <div className="absolute inset-0 bg-pink-500 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden">
          {/* Geometric lines crossing behind */}
          <div className="absolute w-[150%] h-1 bg-black rotate-45"></div>
          <div className="absolute w-[150%] h-1 bg-black -rotate-45"></div>
          {/* Center circle */}
          <div className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-3xl md:text-4xl font-black text-black">?</span>
          </div>
        </div>
      </div>
    );
  }

  const { rank, suit } = card;
  const isRed = suit === 'H' || suit === 'D';
  const colorClass = isRed ? 'text-[#ff0000]' : 'text-black'; // Stark crimson red and pure black

  let suitSymbol = '♠';
  if (suit === 'H') suitSymbol = '♥';
  if (suit === 'D') suitSymbol = '♦';
  if (suit === 'C') suitSymbol = '♣';

  return (
    <div className={containerClasses}>
      {/* Card Front: White container, border-4 border-black, absolute-centered suit, absolute-placed corner labels */}
      <div className={`absolute inset-0 border-4 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] select-none overflow-hidden ${colorClass}`}>
        
        {/* Top-Left Corner */}
        <div className="absolute top-1 left-1 sm:top-2 sm:left-2 flex flex-col items-center leading-none text-xs sm:text-base md:text-xl font-black">
          <span>{rank}</span>
          <span className="text-[10px] sm:text-xs md:text-sm">{suitSymbol}</span>
        </div>

        {/* Center Element (Perfect dead centering, large text size, does not overlap corner numbers) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl sm:text-3xl md:text-4xl font-black leading-none pointer-events-none select-none">
          {suitSymbol}
        </div>

        {/* Bottom-Right Corner (Upside down, absolute bottom right) */}
        <div className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 flex flex-col items-center leading-none text-xs sm:text-base md:text-xl font-black rotate-180">
          <span>{rank}</span>
          <span className="text-[10px] sm:text-xs md:text-sm">{suitSymbol}</span>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [bankroll, setBankroll] = useState(1000);
  const [currentBet, setCurrentBet] = useState(0);
  const [temporaryBet, setTemporaryBet] = useState(0);
  const [deck, setDeck] = useState([]);
  
  const [playerCards, setPlayerCards] = useState([]);
  const [dealerCards, setDealerCards] = useState([]);
  const [gameState, setGameState] = useState('BETTING'); // 'BETTING', 'DEALING', 'INSURANCE_DECISION', 'PLAYER_TURN', 'DEALER_TURN', 'ROUND_OVER'
  
  const [hasInsurance, setHasInsurance] = useState(false);
  const [insuranceBet, setInsuranceBet] = useState(0);
  const [dealerSecondCardHidden, setDealerSecondCardHidden] = useState(true);
  
  const [gameResult, setGameResult] = useState('');
  const [resultBannerText, setResultBannerText] = useState('');
  const [resultBannerSubtext, setResultBannerSubtext] = useState('');
  
  const [stats, setStats] = useState({ wins: 0, losses: 0, pushes: 0, blackjacks: 0 });
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [shakeBankroll, setShakeBankroll] = useState(false);

  // Modal State for Mobile Cabinet
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);

  // Initialize deck on mount
  useEffect(() => {
    setDeck(createDeck());
  }, []);

  const triggerSound = (type) => {
    if (soundEnabled) {
      playSound[type]();
    }
  };

  // Score Calculation
  const calculateScore = (cards) => {
    let score = 0;
    let aces = 0;
    for (const card of cards) {
      if (card.rank === 'A') {
        aces += 1;
        score += 11;
      } else if (['J', 'Q', 'K'].includes(card.rank)) {
        score += 10;
      } else {
        score += parseInt(card.rank, 10);
      }
    }
    while (score > 21 && aces > 0) {
      score -= 10;
      aces -= 1;
    }
    return { score, isSoft: aces > 0 };
  };

  // Draw card and handle auto-reshuffling when shoe runs low (< 40 cards)
  const drawCard = (currentDeck) => {
    const nextDeck = [...currentDeck];
    if (nextDeck.length < 40) {
      const freshDeck = createDeck();
      const card = freshDeck.pop();
      return { card, newDeck: freshDeck };
    }
    const card = nextDeck.pop();
    return { card, newDeck: nextDeck };
  };

  // Betting Controls
  const addBet = (amount) => {
    if (gameState !== 'BETTING') return;
    if (temporaryBet + amount <= bankroll) {
      setTemporaryBet(prev => prev + amount);
      triggerSound('bet');
    } else {
      setShakeBankroll(true);
      triggerSound('clear');
      setTimeout(() => setShakeBankroll(false), 500);
    }
  };

  const clearBet = () => {
    if (gameState !== 'BETTING') return;
    setTemporaryBet(0);
    triggerSound('clear');
  };

  const allIn = () => {
    if (gameState !== 'BETTING') return;
    if (bankroll > 0) {
      setTemporaryBet(bankroll);
      triggerSound('bet');
    } else {
      setShakeBankroll(true);
      triggerSound('clear');
      setTimeout(() => setShakeBankroll(false), 500);
    }
  };

  // Deal sequence
  const startNewRound = () => {
    if (gameState !== 'BETTING' || temporaryBet <= 0) return;

    const bet = temporaryBet;
    setBankroll(prev => prev - bet);
    setCurrentBet(bet);
    setGameState('DEALING');
    setPlayerCards([]);
    setDealerCards([]);
    setDealerSecondCardHidden(true);
    setHasInsurance(false);
    setInsuranceBet(0);

    let currentDeck = [...deck];
    if (currentDeck.length < 40) {
      currentDeck = createDeck();
    }

    const p1 = currentDeck.pop();
    const d1 = currentDeck.pop();
    const p2 = currentDeck.pop();
    const d2 = currentDeck.pop();

    setDeck(currentDeck);

    // Deal Player Card 1
    setTimeout(() => {
      setPlayerCards([p1]);
      triggerSound('deal');
    }, 200);

    // Deal Dealer Card 1 (Visible card)
    setTimeout(() => {
      setDealerCards([d1]);
      triggerSound('deal');
    }, 450);

    // Deal Player Card 2
    setTimeout(() => {
      setPlayerCards([p1, p2]);
      triggerSound('deal');
    }, 700);

    // Deal Dealer Card 2 (Face down)
    setTimeout(() => {
      setDealerCards([d1, d2]);
      triggerSound('deal');
    }, 950);

    // Check conditions after cards are placed
    setTimeout(() => {
      const pScore = calculateScore([p1, p2]).score;
      const dScore = calculateScore([d1, d2]).score;

      if (d1.rank === 'A') {
        // Dealer shows Ace, prompt for Insurance side-bet BEFORE play begins
        setGameState('INSURANCE_DECISION');
        triggerSound('insurance');
      } else if (['10', 'J', 'Q', 'K'].includes(d1.rank)) {
        // Dealer shows a 10-value card, peek for dealer blackjack
        if (dScore === 21) {
          setDealerSecondCardHidden(false);
          triggerSound('deal');
          setTimeout(() => {
            if (pScore === 21) {
              resolveRound('PUSH', false, 0, bet);
            } else {
              resolveRound('DEALER_WIN', false, 0, bet);
            }
          }, 800);
        } else {
          // No dealer blackjack, check player blackjack
          if (pScore === 21) {
            setDealerSecondCardHidden(false);
            setTimeout(() => {
              resolveRound('PLAYER_BLACKJACK', false, 0, bet);
            }, 600);
          } else {
            setGameState('PLAYER_TURN');
          }
        }
      } else {
        // Normal card (2-9)
        if (pScore === 21) {
          setDealerSecondCardHidden(false);
          setTimeout(() => {
            resolveRound('PLAYER_BLACKJACK', false, 0, bet);
          }, 600);
        } else {
          setGameState('PLAYER_TURN');
        }
      }
    }, 1250);
  };

  // Buy or decline Insurance
  const buyInsurance = () => {
    if (gameState !== 'INSURANCE_DECISION') return;
    const insBetVal = currentBet / 2;
    if (bankroll < insBetVal) {
      alert("Insufficient funds for Insurance bet!");
      return;
    }
    setBankroll(prev => prev - insBetVal);
    setInsuranceBet(insBetVal);
    setHasInsurance(true);
    triggerSound('bet');

    checkDealerBlackjack(true, insBetVal);
  };

  const declineInsurance = () => {
    if (gameState !== 'INSURANCE_DECISION') return;
    setHasInsurance(false);
    setInsuranceBet(0);
    triggerSound('clear');

    checkDealerBlackjack(false, 0);
  };

  const checkDealerBlackjack = (insured, insBetVal) => {
    const dScore = calculateScore(dealerCards).score;
    const pScore = calculateScore(playerCards).score;
    const dealerHasBJ = (dScore === 21);

    if (dealerHasBJ) {
      // Reveal dealer card
      setDealerSecondCardHidden(false);
      triggerSound('deal');
      setTimeout(() => {
        if (pScore === 21) {
          resolveRound('PUSH', insured, insBetVal, currentBet);
        } else {
          resolveRound('DEALER_WIN', insured, insBetVal, currentBet);
        }
      }, 800);
    } else {
      // No dealer Blackjack, play continues. Insurance bet is lost.
      if (pScore === 21) {
        setDealerSecondCardHidden(false);
        triggerSound('deal');
        setTimeout(() => {
          resolveRound('PLAYER_BLACKJACK', insured, insBetVal, currentBet);
        }, 800);
      } else {
        setGameState('PLAYER_TURN');
      }
    }
  };

  // Player Actions
  const hit = () => {
    if (gameState !== 'PLAYER_TURN') return;

    const { card, newDeck } = drawCard(deck);
    const newHand = [...playerCards, card];
    setPlayerCards(newHand);
    setDeck(newDeck);
    triggerSound('hit');

    const { score } = calculateScore(newHand);
    if (score > 21) {
      setTimeout(() => {
        resolveRound('PLAYER_BUST', hasInsurance, insuranceBet, currentBet);
      }, 600);
    } else if (score === 21) {
      // Stand automatically
      setDealerSecondCardHidden(false);
      triggerSound('stand');
      setGameState('DEALER_TURN');
    }
  };

  const stand = () => {
    if (gameState !== 'PLAYER_TURN') return;
    triggerSound('stand');
    setDealerSecondCardHidden(false);
    setGameState('DEALER_TURN');
  };

  // Double Down: Only allowed on very first move (2 cards)
  const doubleDown = () => {
    if (gameState !== 'PLAYER_TURN') return;
    if (playerCards.length !== 2 || bankroll < currentBet) return;

    const doubleBetAmt = currentBet;
    setBankroll(prev => prev - doubleBetAmt);
    const finalBet = currentBet * 2;
    setCurrentBet(finalBet);
    triggerSound('bet');

    const { card, newDeck } = drawCard(deck);
    const newHand = [...playerCards, card];
    setPlayerCards(newHand);
    setDeck(newDeck);
    triggerSound('hit');

    const { score } = calculateScore(newHand);
    if (score > 21) {
      setTimeout(() => {
        resolveRound('PLAYER_BUST', hasInsurance, insuranceBet, finalBet);
      }, 600);
    } else {
      setDealerSecondCardHidden(false);
      setGameState('DEALER_TURN');
    }
  };

  // Dealer Turn loop in useEffect
  useEffect(() => {
    if (gameState !== 'DEALER_TURN') return;

    const { score, isSoft } = calculateScore(dealerCards);

    // Dealer Behavior: MUST hit on a soft 17 and stand on a hard 17 or higher.
    if (score < 17 || (score === 17 && isSoft)) {
      const timer = setTimeout(() => {
        const { card, newDeck } = drawCard(deck);
        setDealerCards(prev => [...prev, card]);
        setDeck(newDeck);
        triggerSound('deal');
      }, 800);
      return () => clearTimeout(timer);
    } else {
      // Dealer Stands
      const timer = setTimeout(() => {
        const pScore = calculateScore(playerCards).score;
        if (score > 21) {
          resolveRound('DEALER_BUST', hasInsurance, insuranceBet, currentBet);
        } else if (pScore > score) {
          resolveRound('PLAYER_WIN', hasInsurance, insuranceBet, currentBet);
        } else if (pScore < score) {
          resolveRound('DEALER_WIN', hasInsurance, insuranceBet, currentBet);
        } else {
          resolveRound('PUSH', hasInsurance, insuranceBet, currentBet);
        }
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [gameState, dealerCards, deck]);

  // Resolve payouts and stats
  const resolveRound = (resultType, insured = hasInsurance, insBetVal = insuranceBet, betVal = currentBet) => {
    let payout = 0;
    let netChange = 0;
    let outcomeLabel = '';

    const dScore = calculateScore(dealerCards).score;
    const dealerHasBJ = (dScore === 21 && dealerCards.length === 2);

    // 1. Hand Outcome Math
    if (resultType === 'PLAYER_BLACKJACK') {
      payout = Math.floor(betVal * 2.5); // Natural Blackjack pays 3:2 (returns bet + 1.5 * bet)
      netChange = Math.floor(betVal * 1.5);
      outcomeLabel = 'PLAYER WINS (3:2 BLACKJACK)';
      setStats(prev => ({ ...prev, wins: prev.wins + 1, blackjacks: prev.blackjacks + 1 }));
      triggerSound('win');
    } else if (resultType === 'PLAYER_WIN' || resultType === 'DEALER_BUST') {
      payout = betVal * 2; // Standard win pays 1:1 (returns bet + 1 * bet)
      netChange = betVal;
      outcomeLabel = 'PLAYER WINS';
      setStats(prev => ({ ...prev, wins: prev.wins + 1 }));
      triggerSound('win');
    } else if (resultType === 'DEALER_WIN' || resultType === 'PLAYER_BUST') {
      payout = 0;
      netChange = -betVal;
      outcomeLabel = 'HOUSE WINS';
      setStats(prev => ({ ...prev, losses: prev.losses + 1 }));
      if (resultType === 'PLAYER_BUST') {
        triggerSound('bust');
      } else {
        triggerSound('lose');
      }
    } else if (resultType === 'PUSH') {
      payout = betVal; // Tie returns player bet
      netChange = 0;
      outcomeLabel = 'PUSH';
      setStats(prev => ({ ...prev, pushes: prev.pushes + 1 }));
      triggerSound('push');
    }

    // 2. Insurance Math
    let insPayout = 0;
    let insNet = 0;

    if (insured) {
      if (dealerHasBJ) {
        insPayout = insBetVal * 3; // Insurance pays 2:1 (returns insurance bet + 2 * insurance bet)
        insNet = insBetVal * 2;
        outcomeLabel = 'INSURANCE PAID';
      } else {
        insPayout = 0;
        insNet = -insBetVal; // House collects insurance bet
      }
    }

    // Apply to bankroll
    setBankroll(prev => prev + payout + insPayout);
    setGameState('ROUND_OVER');
    setGameResult(resultType);
    setResultBannerText(outcomeLabel);
    
    const totalWinLoss = netChange + insNet;
    setResultBannerSubtext(
      (totalWinLoss >= 0 ? '+' : '') + `$${totalWinLoss}`
    );
  };

  // Next Hand / Reset
  const playNextHand = () => {
    setTemporaryBet(Math.min(currentBet, bankroll));
    setCurrentBet(0);
    setPlayerCards([]);
    setDealerCards([]);
    setGameState('BETTING');
    setHasInsurance(false);
    setInsuranceBet(0);
    setDealerSecondCardHidden(true);
    triggerSound('bet');
  };

  const resetBankroll = () => {
    setBankroll(1000);
    setTemporaryBet(0);
    setCurrentBet(0);
    setPlayerCards([]);
    setDealerCards([]);
    setGameState('BETTING');
    setStats({ wins: 0, losses: 0, pushes: 0, blackjacks: 0 });
    triggerSound('bet');
  };

  // Compute values for UI rendering
  const pScoreObj = calculateScore(playerCards);
  const dScoreObj = calculateScore(dealerCards);

  // Render chip stacks inside the table bet circle
  const renderBetChipsStack = (amount) => {
    const chips100 = Math.floor(amount / 100);
    let rem = amount % 100;
    const chips50 = Math.floor(rem / 50);
    rem = rem % 50;
    const chips10 = Math.floor(rem / 10);
    rem = rem % 10;
    const chips5 = Math.floor(rem / 5);

    const chipsList = [];
    for (let i = 0; i < chips100; i++) chipsList.push({ val: 100, color: 'bg-rose-500 text-white' });
    for (let i = 0; i < chips50; i++) chipsList.push({ val: 50, color: 'bg-orange-400 text-black' });
    for (let i = 0; i < chips10; i++) chipsList.push({ val: 10, color: 'bg-yellow-300 text-black' });
    for (let i = 0; i < chips5; i++) chipsList.push({ val: 5, color: 'bg-lime-400 text-black' });

    // Limit to 4 chips maximum for mobile height constraint
    const displayChips = chipsList.slice(-4);

    if (displayChips.length === 0) {
      return <span className="text-[9px] text-black/40 font-black tracking-tighter">NO BET</span>;
    }

    return (
      <div className="relative w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
        {displayChips.map((chip, idx) => (
          <div
            key={idx}
            className={`absolute w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-black flex items-center justify-center font-black text-[8px] sm:text-[9px] shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${chip.color}`}
            style={{
              transform: `translateY(-${idx * 2}px) rotate(${idx * 8 - 10}deg)`,
              zIndex: idx
            }}
          >
            ${chip.val}
          </div>
        ))}
      </div>
    );
  };

  const canDoubleDown = playerCards.length === 2 && bankroll >= currentBet;

  return (
    <div className="w-full h-screen h-[100dvh] bg-[#111116] flex justify-center items-center overflow-hidden select-none p-0">
      
      {/* Mobile-first responsive wrapper cabinet */}
      <div className="w-full max-w-md mx-auto h-[100dvh] md:h-[95dvh] md:max-h-[850px] bg-cyan-400 border-none md:border-4 md:border-black md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative flex flex-col justify-between overflow-hidden p-3 text-black">
        
        {/* 1. HEADER HUD PANEL (Height ~8%) */}
        <div className="flex items-center justify-between border-b-4 border-black pb-2 gap-2 shrink-0 z-20">
          
          {/* Title Banner */}
          <div className="bg-yellow-400 border-2 border-black px-2 py-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <h1 className="text-sm sm:text-base font-black uppercase text-black">
              BlackJack
            </h1>
          </div>

          {/* Bankroll cash badge */}
          <div className={`bg-orange-400 border-2 border-black px-2 py-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1 transition-all ${shakeBankroll ? 'shake-anim bg-rose-500' : ''}`}>
            <Coins className="w-3.5 h-3.5" />
            <span className="text-xs sm:text-sm font-black">${bankroll.toLocaleString()}</span>
          </div>

          {/* Icon control toggles */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                setSoundEnabled(prev => !prev);
                triggerSound('bet');
              }}
              className={`p-1 border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all ${soundEnabled ? 'bg-lime-400' : 'bg-rose-400'}`}
              title="Toggle Sound"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5 stroke-[3]" /> : <VolumeX className="w-3.5 h-3.5 stroke-[3]" />}
            </button>
            <button
              onClick={() => {
                setShowStatsModal(true);
                triggerSound('bet');
              }}
              className="p-1 bg-lime-400 border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all"
              title="Show Stats"
            >
              <Trophy className="w-3.5 h-3.5 stroke-[3]" />
            </button>
            <button
              onClick={() => {
                setShowRulesModal(true);
                triggerSound('bet');
              }}
              className="p-1 bg-yellow-300 border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all"
              title="Show Rules"
            >
              <Info className="w-3.5 h-3.5 stroke-[3]" />
            </button>
          </div>

        </div>

        {/* 2. GAME AREA WRAPPER (Auto-distributes spacing underneath header, fills screen height without overflow) */}
        <div className="flex-1 flex flex-col justify-between py-2 overflow-hidden relative z-10">

          {/* Dealer Hand Section */}
          <div className="h-[20%] mt-2 flex flex-col justify-center gap-1 w-full relative select-none">
            <div className="flex justify-between items-center px-1">
              <span className="bg-black text-cyan-300 px-2 py-0.5 font-black text-[10px] sm:text-xs border border-black uppercase tracking-wider">
                Dealer
              </span>
              {dealerCards.length > 0 && (
                <span className="bg-black text-white border border-black px-1.5 py-0.5 font-black text-[10px] sm:text-xs shadow-[1px_1px_0px_0px_rgba(0,0,0,0.5)]">
                  Dealer:{' '}
                  {dealerSecondCardHidden && gameState !== 'ROUND_OVER'
                    ? calculateScore([dealerCards[0]]).score + ' + ?'
                    : dScoreObj.score}
                  {dealerSecondCardHidden && gameState !== 'ROUND_OVER'
                    ? ''
                    : dScoreObj.isSoft && dScoreObj.score <= 21
                    ? ' (Soft)'
                    : ''}
                </span>
              )}
            </div>

            {/* Dealer's Cards - Overlapping Horizontal Stack (Centering and negative space) */}
            <div className="flex items-center justify-center w-full grow overflow-visible">
              {dealerCards.length === 0 ? (
                <div className="border-2 border-dashed border-black/30 w-20 h-[120px] sm:w-[88px] sm:h-[132px] md:w-24 md:h-[144px] flex items-center justify-center text-[10px] font-black text-black/30 uppercase">
                  DECK
                </div>
              ) : (
                <div className="flex flex-row justify-center items-center -space-x-8 sm:-space-x-10 md:-space-x-12 overflow-visible w-full">
                  {dealerCards.map((card, idx) => (
                    <CardComponent
                      key={card.id}
                      card={card}
                      hidden={idx === 1 && dealerSecondCardHidden}
                      index={idx}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Center Felt Watermark Stamp (Slightly shrunk to prevent clipping) */}
          <div className="h-[12%] flex flex-col items-center justify-center pointer-events-none select-none text-center text-black/30 shrink-0 z-0">
            <div className="text-base sm:text-lg font-black tracking-widest uppercase border-b-2 border-black/20 pb-0.5 leading-none">
              Blackjack
            </div>
            <div className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider mt-0.5 leading-none">
              PAYS 3 TO 2 • DEALER HITS SOFT 17
            </div>
          </div>

          {/* Player Hand & Active Bet Circle Section */}
          <div className="h-[35%] flex flex-col justify-between w-full relative select-none">
            
            {/* Player Score Bar */}
            <div className="flex justify-between items-center px-1">
              <span className="bg-black text-cyan-300 px-2 py-0.5 font-black text-[10px] sm:text-xs border border-black uppercase tracking-wider">
                Player
              </span>
              {playerCards.length > 0 && (
                <span className="bg-black text-white border border-black px-1.5 py-0.5 font-black text-[10px] sm:text-xs shadow-[1px_1px_0px_0px_rgba(0,0,0,0.5)]">
                  Player: {pScoreObj.score}
                  {pScoreObj.isSoft && pScoreObj.score < 21 ? ' (Soft)' : ''}
                </span>
              )}
            </div>

            {/* Player's Cards - Overlapping Horizontal Stack (Centering and negative space) */}
            <div className="flex items-center justify-center w-full grow overflow-visible">
              {playerCards.length === 0 ? (
                <div className="border-2 border-dashed border-black/30 w-20 h-[120px] sm:w-[88px] sm:h-[132px] md:w-24 md:h-[144px] flex items-center justify-center text-[10px] font-black text-black/30 uppercase">
                  CARDS
                </div>
              ) : (
                <div className="flex flex-row justify-center items-center -space-x-8 sm:-space-x-10 md:-space-x-12 overflow-visible w-full">
                  {playerCards.map((card, idx) => (
                    <CardComponent
                      key={card.id}
                      card={card}
                      hidden={false}
                      index={idx}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Betting Slot Circle */}
            <div className="flex items-center justify-center shrink-0 mt-1">
              <div className="border-2 border-dashed border-black rounded-full w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-cyan-400 shadow-inner relative">
                {gameState === 'BETTING' ? (
                  renderBetChipsStack(temporaryBet)
                ) : (
                  renderBetChipsStack(currentBet)
                )}
                {((gameState === 'BETTING' && temporaryBet > 0) || (gameState !== 'BETTING' && currentBet > 0)) && (
                  <div className="absolute -bottom-2 bg-yellow-300 border border-black font-black text-[8px] sm:text-[9px] px-1.5 py-0.2 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] tracking-tighter text-black leading-none uppercase">
                    BET: ${gameState === 'BETTING' ? temporaryBet : currentBet}
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Chips Selector & Action Buttons Section - Thumb-Zone Control Bar (Locked to base of the screen) */}
          <div className="h-[25%] flex flex-col justify-end w-full gap-2 shrink-0 select-none pb-1">
            
            {/* Betting controls */}
            {gameState === 'BETTING' && (
              <div className="flex flex-col gap-2 w-full">
                {/* Chip stacks - Shrunk slightly to w-12 h-12 to not crowd the screen */}
                <div className="flex items-center justify-center gap-2">
                  {[5, 10, 50, 100].map(val => {
                    let color = 'bg-lime-400 text-black';
                    if (val === 10) color = 'bg-yellow-300 text-black';
                    if (val === 50) color = 'bg-orange-400 text-black';
                    if (val === 100) color = 'bg-rose-500 text-white';
                    
                    return (
                      <button
                        key={val}
                        onClick={() => addBet(val)}
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 border-black flex items-center justify-center font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all ${color}`}
                      >
                        ${val}
                      </button>
                    );
                  })}
                </div>

                {/* Bet Actions - 3-column equal width grid at the bottom thumb zone */}
                <div className="grid grid-cols-3 gap-2 w-full px-3 pb-4">
                  <button
                    onClick={clearBet}
                    disabled={temporaryBet === 0}
                    className="bg-rose-400 text-black font-black uppercase text-xs py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0 disabled:active:translate-x-0 disabled:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  >
                    Clear
                  </button>
                  <button
                    onClick={allIn}
                    className="bg-orange-400 text-black font-black uppercase text-xs py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all"
                  >
                    All In
                  </button>
                  <button
                    onClick={startNewRound}
                    disabled={temporaryBet <= 0}
                    className="bg-yellow-300 text-black font-black uppercase text-xs py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0 disabled:active:translate-x-0 disabled:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-1"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Deal
                  </button>
                </div>
              </div>
            )}

            {/* Hand Action Controls - 3-column equal width grid at the bottom thumb zone */}
            {gameState === 'PLAYER_TURN' && (
              <div className="grid grid-cols-3 gap-2 w-full px-3 pb-4">
                <button
                  onClick={hit}
                  className="bg-yellow-300 hover:bg-yellow-400 text-black font-black uppercase text-xs py-2.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[3]" /> Hit
                </button>
                <button
                  onClick={stand}
                  className="bg-rose-400 hover:bg-rose-500 text-black font-black uppercase text-xs py-2.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-1"
                >
                  <Hand className="w-3.5 h-3.5 stroke-[3]" /> Stand
                </button>
                <button
                  onClick={doubleDown}
                  disabled={!canDoubleDown}
                  className="bg-cyan-400 hover:bg-cyan-500 text-black font-black uppercase text-xs py-2.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0 disabled:active:translate-x-0 disabled:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-1"
                >
                  <TrendingUp className="w-3.5 h-3.5 stroke-[3]" /> Double
                </button>
              </div>
            )}

            {/* Deal status banner */}
            {gameState === 'DEALING' && (
              <div className="bg-black text-yellow-300 border-2 border-black py-2.5 mx-3 mb-4 text-center font-black uppercase tracking-wider text-xs">
                Dealing Cards...
              </div>
            )}

            {/* Dealer stand/draw status banner */}
            {gameState === 'DEALER_TURN' && (
              <div className="bg-black text-cyan-300 border-2 border-black py-2.5 mx-3 mb-4 text-center font-black uppercase tracking-wider text-xs">
                Dealer's turn...
              </div>
            )}

          </div>

        </div>

        {/* 3. INSURANCE DECISION FULL-SCREEN OVERLAY MODAL */}
        {gameState === 'INSURANCE_DECISION' && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-40">
            <div className="bg-purple-500 border-4 border-black p-5 max-w-xs w-full shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-white text-center flex flex-col items-center gap-3">
              <Shield className="w-10 h-10 text-yellow-300 stroke-[2.5]" />
              <h3 className="text-xl font-black uppercase tracking-wider text-yellow-300 leading-none">
                Buy Insurance?
              </h3>
              <p className="text-[10px] font-black uppercase text-white/95">
                Dealer shows Ace. Insurance costs 50% of your bet (${currentBet / 2}) and pays 2:1 on Dealer Blackjack.
              </p>
              <div className="grid grid-cols-2 gap-2 w-full mt-1">
                <button
                  onClick={buyInsurance}
                  className="bg-yellow-300 text-black font-black uppercase text-xs py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)]"
                >
                  Buy (${currentBet / 2})
                </button>
                <button
                  onClick={declineInsurance}
                  className="bg-rose-400 text-black font-black uppercase text-xs py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)]"
                >
                  Decline
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 4. ROUND RESOLVED POPUP MODAL */}
        {gameState === 'ROUND_OVER' && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-40">
            <div className="bg-white border-4 border-black p-5 max-w-xs w-full shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-center flex flex-col items-center gap-3">
              
              {/* Status */}
              <div className="w-full bg-black text-white py-2 px-2 border-2 border-black uppercase font-black tracking-tighter text-xs sm:text-sm">
                {resultBannerText}
              </div>

              {/* Net earnings */}
              <div className="flex flex-col items-center leading-none">
                <span className="text-[9px] font-black uppercase text-black/60">Net Result</span>
                <span className={`text-3xl font-black ${resultBannerSubtext.startsWith('+') ? 'text-green-600' : resultBannerSubtext.startsWith('-$0') || resultBannerSubtext.startsWith('+$0') ? 'text-black' : 'text-red-600'}`}>
                  {resultBannerSubtext}
                </span>
              </div>

              {/* Hand controls */}
              <div className="w-full">
                {bankroll > 0 ? (
                  <button
                    onClick={playNextHand}
                    className="w-full bg-lime-400 text-black font-black uppercase py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] text-xs sm:text-sm flex items-center justify-center gap-1.5 hover:bg-lime-500"
                  >
                    Next Hand <Play className="w-3 h-3 fill-current" />
                  </button>
                ) : (
                  <div className="flex flex-col gap-2 w-full">
                    <div className="bg-rose-500 text-white font-black uppercase text-[10px] py-1 border border-black">
                      BUSTED! NO MONEY REMAINING!
                    </div>
                    <button
                      onClick={resetBankroll}
                      className="w-full bg-yellow-300 text-black font-black uppercase py-2.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] text-xs sm:text-sm flex items-center justify-center gap-1 hover:bg-yellow-400"
                    >
                      Reset Bankroll <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 5. CABINET MODAL: STATISTICS */}
        {showStatsModal && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-cyan-300 border-4 border-black p-5 w-full max-w-sm shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-3 text-black relative">
              <button 
                onClick={() => {
                  setShowStatsModal(false);
                  triggerSound('clear');
                }}
                className="absolute top-2.5 right-2.5 border-2 border-black p-1 bg-rose-400 font-bold active:translate-x-[1px] active:translate-y-[1px] shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
              >
                <X className="w-3.5 h-3.5 stroke-[3]" />
              </button>
              <h2 className="text-base font-black uppercase tracking-wider border-b-2 border-black pb-1 flex items-center gap-1.5">
                <Trophy className="w-4 h-4" /> Statistics
              </h2>
              <div className="grid grid-cols-2 gap-2 text-center mt-1">
                <div className="bg-white border-2 border-black p-1.5 flex flex-col justify-center">
                  <span className="text-[8px] font-bold uppercase text-black/60">Hands Played</span>
                  <span className="text-lg font-black">{stats.wins + stats.losses + stats.pushes}</span>
                </div>
                <div className="bg-white border-2 border-black p-1.5 flex flex-col justify-center">
                  <span className="text-[8px] font-bold uppercase text-black/60">Wins</span>
                  <span className="text-lg font-black text-green-700">{stats.wins}</span>
                </div>
                <div className="bg-white border-2 border-black p-1.5 flex flex-col justify-center">
                  <span className="text-[8px] font-bold uppercase text-black/60">Losses</span>
                  <span className="text-lg font-black text-red-600">{stats.losses}</span>
                </div>
                <div className="bg-white border-2 border-black p-1.5 flex flex-col justify-center">
                  <span className="text-[8px] font-bold uppercase text-black/60">Blackjacks</span>
                  <span className="text-lg font-black text-purple-700">{stats.blackjacks}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. CABINET MODAL: RULES */}
        {showRulesModal && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-yellow-300 border-4 border-black p-5 w-full max-w-sm shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-3 text-black relative">
              <button 
                onClick={() => {
                  setShowRulesModal(false);
                  triggerSound('clear');
                }}
                className="absolute top-2.5 right-2.5 border-2 border-black p-1 bg-rose-400 font-bold active:translate-x-[1px] active:translate-y-[1px] shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
              >
                <X className="w-3.5 h-3.5 stroke-[3]" />
              </button>
              <h2 className="text-base font-black uppercase tracking-wider border-b-2 border-black pb-1 flex items-center gap-1.5">
                <Info className="w-4 h-4" /> Casino Rules
              </h2>
              <ul className="text-[11px] font-black uppercase flex flex-col gap-2 list-none pl-0 mt-1">
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-black shrink-0 stroke-[3]" />
                  8-deck shoe (reshuffled &lt; 40 cards)
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-black shrink-0 stroke-[3]" />
                  Dealer hits on soft 17
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-black shrink-0 stroke-[3]" />
                  Blackjack pays 3 to 2
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-black shrink-0 stroke-[3]" />
                  Insurance pays 2 to 1 (costs half bet)
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-black shrink-0 stroke-[3]" />
                  Double down on first move (2 cards)
                </li>
              </ul>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
