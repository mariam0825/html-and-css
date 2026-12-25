import { useState } from "react";
import styles from "./Calculator.module.css";

const Calculator = () => {
    const [solve, setSolve] = useState("");

    const handleClick = (value) => {
        setSolve(solve + value);
    };

    const clear = () => {
        setSolve("");
    };

    const deleteLast = () => {
        setSolve(solve.slice(0, -1));
    };

    const calculate = () => {
        const result = eval(solve);
        setSolve(String(result));
    };

    return (
        <div className={styles.wrapper}>
            <header>
                <div className={styles.pageBanner}>
                    <h1 className={styles.title}>Mariam Calculator</h1>

                    <form
                        className={styles.solve}
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <input type="text"name="solve"value={solve} placeholder="What do you want to solve..."
                            readOnly
                        />
                    </form>
                </div>
            </header>

            <div className={styles.calculator}>
                <div className={styles.buttons}>
                    <button onClick={clear}>AC</button>
                    <button onClick={deleteLast}>DEL</button>
                    <button onClick={() => handleClick("%")}>%</button>
                    <button onClick={() => handleClick("/")}>÷</button>

                    <button onClick={() => handleClick("7")}>7</button>
                    <button onClick={() => handleClick("8")}>8</button>
                    <button onClick={() => handleClick("9")}>9</button>
                    <button onClick={() => handleClick("*")}>×</button>

                    <button onClick={() => handleClick("4")}>4</button>
                    <button onClick={() => handleClick("5")}>5</button>
                    <button onClick={() => handleClick("6")}>6</button>
                    <button onClick={() => handleClick("-")}>−</button>

                    <button onClick={() => handleClick("1")}>1</button>
                    <button onClick={() => handleClick("2")}>2</button>
                    <button onClick={() => handleClick("3")}>3</button>
                    <button onClick={() => handleClick("+")}>+</button>

                    <button onClick={() => handleClick("0")}>0</button>
                    <button onClick={() => handleClick(".")}>.</button>
                    <button onClick={() => handleClick("%")}>%</button>
                    <button className={styles.equal} onClick={calculate}>=</button>
                </div>
            </div>
        </div>
    );
};

export default Calculator;
