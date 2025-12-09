import { useState } from 'react'
import './App.css'

function App() {
    const [meal, setMeal] = useState(null)
    const [isDecided, setIsDecided] = useState(false)

    // メニューリスト（名前と絵文字のペア）
    const meals = [
        { name: "カレーライス", emoji: "🍛" },
        { name: "ハンバーグ", emoji: "🍖" },
        { name: "寿司", emoji: "🍣" },
        { name: "焼肉", emoji: "🥩" },
        { name: "ラーメン", emoji: "🍜" },
        { name: "オムライス", emoji: "🍳" },
        { name: "パスタ", emoji: "🍝" },
        { name: "うどん", emoji: "🥢" },
        { name: "お好み焼き", emoji: "🥞" },
        { name: "唐揚げ定食", emoji: "🍗" },
        { name: "ピザ", emoji: "🍕" },
        { name: "牛丼", emoji: "🍚" },
        { name: "親子丼", emoji: "🥣" },
        { name: "サンドイッチ", emoji: "🥪" },
        { name: "ステーキ", emoji: "🥩" }
    ]

    const decideMeal = () => {
        // すでに抽選中なら何もしない
        const resultArea = document.querySelector('.result-text');
        if (resultArea && resultArea.classList.contains('shuffling')) return;

        setIsDecided(false); // アニメーションリセット
        let count = 0;
        const maxCount = 20;
        const intervalTime = 100;

        const timer = setInterval(() => {
            const random = Math.floor(Math.random() * meals.length);
            setMeal(meals[random]);
            count++;

            if (count >= maxCount) {
                clearInterval(timer);
                const finalRandom = Math.floor(Math.random() * meals.length);
                setMeal(meals[finalRandom]);
                setIsDecided(true); // 決定！
            }
        }, intervalTime);
    }

    return (
        <div className="App">
            <div className="container">
                <h1>今日のゴハン<br />何にする？</h1>
                <div className="card">
                    <div className="result-area">
                        {meal ?
                            <div className={`result-content ${isDecided ? 'pop-animation' : ''}`}>
                                <div className="emoji-display">{meal.emoji}</div>
                                <div className="name-display">{meal.name}</div>
                            </div>
                            : <span className="placeholder">???</span>
                        }
                    </div>
                    <button onClick={decideMeal} className="decide-button">
                        決める！
                    </button>
                </div>
            </div>
        </div>
    )
}

export default App
