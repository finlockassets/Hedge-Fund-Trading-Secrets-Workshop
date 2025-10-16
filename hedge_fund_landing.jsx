import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function HedgeFundLanding() {
  useEffect(() => {
    document.title = "Hedge Fund Trading Secrets | ₹299 Binge Workshop";
  }, []);

  return (
    <div className="bg-white text-black min-h-screen font-sans">
      <header className="text-center py-16 px-4 max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-orange-600"
        >
          💥 ATTENTION: Struggling With Trading Consistency?
        </motion.h1>
        <p className="mt-4 text-xl text-gray-700">
          Your Strategy Isn’t Broken. <br />
          Your Process Is Missing.
        </p>
        <p className="mt-6 text-lg text-gray-600">
          What if, in just 3 days, you could learn how hedge fund traders think, trade, and <strong>protect capital</strong> — in Hinglish, with Indian tools — for just ₹299?
        </p>
        <ul className="text-left mt-6 text-gray-700 text-base max-w-2xl mx-auto space-y-2">
          <li>🎯 No tips. No 20-indicator confusion.</li>
          <li>📈 Just 3 proven setups + a fixed-risk system used by top prop traders.</li>
          <li>🔒 Designed for working professionals with 60–90 mins/day.</li>
        </ul>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-6"
        >
          <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white">
            Join Now for ₹299
          </Button>
        </motion.div>
      </header>

      <section className="py-16 px-4 max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-black mb-4">😖 THE PROBLEM</h2>
          <p className="text-gray-700 leading-relaxed">
            Most traders in India lose money. Not because they’re dumb… but because no one taught them how institutions trade.
            <br /><br />
            Here’s what you’ve probably experienced:
            <ul className="list-disc list-inside mt-4 space-y-1">
              <li>You win 1 trade, but lose 3.</li>
              <li>You follow Telegram tips or YouTube videos, but still feel lost.</li>
              <li>Your stop-loss keeps hitting.</li>
              <li>You hesitate. You overtrade. You don’t know where you went wrong.</li>
            </ul>
            <br />
            <strong>Truth is:</strong> You’re not trading. You’re reacting.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-black mb-4">🔥 AGITATE THE PAIN</h2>
          <p className="text-gray-700 leading-relaxed">
            Every trade becomes an emotional gamble. You start hoping… praying… guessing. And slowly, your confidence dies.
            <br /><br />
            You begin to think:
            <em>
              <br />“Maybe trading isn’t for me…”
              <br />“Maybe the market is rigged…”
              <br />“Maybe I need one more indicator…”
            </em>
            <br /><br />
            No. <br />
            What you need is a <strong>clear, proven, institutional process</strong> — and the <strong>mindset to follow it with discipline</strong>.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-orange-600">✅ THE SOLUTION</h2>
          <p className="mt-4 text-lg font-semibold">HEDGE FUND TRADING SECRETS<br />3-DAY LIVE BINGE WORKSHOP (In Hinglish)</p>
          <p className="mt-2 text-gray-700">
            Learn the 3 Playbooks + 1 Risk Formula + Trader Mindset used by real fund managers — simplified for NIFTY & BANKNIFTY.
          </p>
          <p className="mt-4 text-black font-bold">💰 ₹299 Only | Live on Zoom | Recordings for 14 Days</p>
        </div>
      </section>

      <section className="py-16 px-4 max-w-6xl mx-auto bg-black text-white">
        <h3 className="text-3xl font-bold mb-8 text-center">🧠 WHAT YOU’LL LEARN IN 3 POWER-PACKED DAYS</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[{
            day: "🟩 DAY 1",
            title: "Strategy Secrets",
            points: [
              "3 Intraday Playbooks: VWAP Reversion, Breakout-Retest, Opening Drive",
              "How to pre-plan your trades before 9:15 AM",
              "Live chart replays with rule-based entries",
              "🎬 Cliffhanger: One invisible edge pros never trade without."
            ]
          }, {
            day: "🟨 DAY 2",
            title: "Risk Management Secrets",
            points: [
              "The '1R Rule' that makes losses feel like nothing",
              "Lot sizing, daily risk cap, revenge control",
              "How to survive market drawdowns like a hedge fund",
              "🎬 Cliffhanger: The mental trap that ruins even perfect setups."
            ]
          }, {
            day: "🟥 DAY 3",
            title: "Mindset Secrets",
            points: [
              "Stop overthinking, freezing, and overtrading",
              "Build a 'probability thinker' brain",
              "Start journaling like a prop desk in 5 mins",
              "Access to our 7-Day Discipline Sprint post-course",
              "🎯 Eligibility to apply for the ₹50K Mastermind"
            ]
          }].map(({ day, title, points }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
            >
              <Card className="bg-white border-none shadow-xl text-black">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-orange-600">{day}</h3>
                  <h4 className="text-2xl mt-2 font-semibold">{title}</h4>
                  <ul className="list-disc mt-4 ml-4 text-gray-800 space-y-2">
                    {points.map((p, j) => (
                      <li key={j}>{p}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-orange-600 py-16 px-4 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">💼 WHAT YOU GET (FOR JUST ₹299)</h2>
        <ul className="max-w-2xl mx-auto text-left text-white text-lg space-y-2 mb-6">
          <li>🔐 3 Live Binge Class Sessions – ₹1,499</li>
          <li>🔐 3 Playbook PDFs (Setups) – ₹799</li>
          <li>🔐 Risk Calculator (Google Sheet) – ₹599</li>
          <li>🔐 30-Trades Tracker (Discipline Tool) – ₹499</li>
          <li>🔐 Broker Setup Workflow (Zerodha/Upstox) – ₹399</li>
          <li>🔐 WhatsApp Community + Accountability – ₹499</li>
          <li>🔐 Recordings for 14 Days – ₹299</li>
          <li><strong>Total Value: ₹5,594 → Yours for ₹299</strong></li>
        </ul>
        <p className="text-white font-semibold">🎁 Fast Action Bonus (first 200 seats): Hedge Fund Pre-Market Planner Sheet</p>
        <p className="text-white font-semibold mt-2">🎁 Live Attendance Bonus: NIFTY Opening Drive Cheatsheet</p>
      </section>

      <section className="bg-white py-16 px-4 text-center">
        <h2 className="text-3xl font-bold text-black mb-6">💬 REAL STORIES FROM REAL PEOPLE</h2>
        <div className="max-w-3xl mx-auto space-y-6 text-gray-700">
          <blockquote>“I’ve taken 5 courses before this. Nothing was this clear. ₹299 is a joke for this.”<br /><span className="font-semibold">— Raghav, IT Engineer</span></blockquote>
          <blockquote>“The 2-Strike Rule on Day 2 stopped my revenge trades overnight.”<br /><span className="font-semibold">— Sonal, Trader & Mom</span></blockquote>
          <blockquote>“My first 3 trades after this class were peaceful. First time I felt like a professional.”<br /><span className="font-semibold">— Aman, Operations Manager</span></blockquote>
        </div>
      </section>

      <section className="bg-black py-16 px-4 text-white text-center">
        <h2 className="text-2xl font-bold mb-2">🎁 NO RISK TO JOIN</h2>
        <p className="mb-4">If after Day 1 you feel it’s not for you, just message us within 24 hours. You’ll get your ₹299 back. No questions asked.</p>
        <p className="text-gray-300">✅ GST Invoice included • ✅ UPI, Cards, Net Banking supported • ✅ No hidden charges. No surprises.</p>
      </section>

      <section className="bg-orange-600 py-16 px-4 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">🚀 FINAL CALL TO ACTION</h2>
        <p className="text-xl mb-6">If you’ve ever said:</p>
        <p className="italic text-lg">“I want to trade smart, not gamble…”<br />“I need someone to show me a real system…”<br />“I just want to stop losing money…”</p>
        <p className="text-xl mt-6">Then this is your moment.</p>
        <ul className="text-lg mt-4 mb-6">
          <li>✅ ₹299.</li>
          <li>✅ 3 Days.</li>
          <li>✅ Life-changing clarity.</li>
        </ul>
        <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-200">
          🔵 JOIN NOW — GRAB YOUR SEAT (₹299)
        </Button>
        <p className="mt-4 text-white text-opacity-80">Seats filling fast. Next class starts [Insert Date]<br />You’ll receive an instant WhatsApp group invite + welcome kit.</p>
      </section>
    </div>
  );
}
