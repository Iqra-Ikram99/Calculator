import { useState } from 'react';
import Button from './Button';

function Calculator() {
    const [display, setDisplay] = useState("0"); //what user will see on screen
    const [expression, setExpression] = useState(""); //stores full expression a a string

    const input = (value) => {
        if (display === "0") {
            setDisplay(value);
            setExpression(value);
        } else {
            setDisplay(display + value);
            setExpression(expression + value);
        }
    };

    const clear = () => {
        setDisplay("0");
        setExpression("");
    };

    const calculate = () => {
        try {
            let result = eval(expression);
            setDisplay(String(result));
            setExpression(String(result));
        } catch {
            setDisplay("Error");
            setExpression("");
        }
    };

    const toggleSign = () => {
        try {
            let result = eval(expression);
            result = -result;
            setDisplay(String(result));
            setExpression(String(result));
        } catch {
            setDisplay("Error");
            setExpression("");
        }
    };

    const percentage = () => {
        try {
            let result = eval(expression);
            result = result / 100;
            setDisplay(String(result));
            setExpression(String(result));
        } catch {
            setDisplay("Error");
            setExpression("");
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
            <div className="bg-zinc-900 w-full max-w-[340px] rounded-3xl shadow-2xl overflow-hidden">

                {/* Display */}
                <div className="px-6 pt-12 pb-8">
                    <div className="text-right text-white text-7xl font-light min-h-[90px]">
                        {display}
                    </div>
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-4 gap-2 p-4">

                    <Button label="AC" onClick={clear} className="bg-zinc-300 text-black" />
                    <Button label="+/-" onClick={toggleSign} className="bg-zinc-300 text-black" />
                    <Button label="%" onClick={percentage} className="bg-zinc-300 text-black" />
                    <Button label="÷" onClick={() => input('/')} className="bg-orange-500 text-white" />

                    <Button label="7" onClick={() => input('7')} className="bg-zinc-700 text-white" />
                    <Button label="8" onClick={() => input('8')} className="bg-zinc-700 text-white" />
                    <Button label="9" onClick={() => input('9')} className="bg-zinc-700 text-white" />
                    <Button label="×" onClick={() => input('*')} className="bg-orange-500 text-white" />

                    <Button label="4" onClick={() => input('4')} className="bg-zinc-700 text-white" />
                    <Button label="5" onClick={() => input('5')} className="bg-zinc-700 text-white" />
                    <Button label="6" onClick={() => input('6')} className="bg-zinc-700 text-white" />
                    <Button label="−" onClick={() => input('-')} className="bg-orange-500 text-white" />

                    <Button label="1" onClick={() => input('1')} className="bg-zinc-700 text-white" />
                    <Button label="2" onClick={() => input('2')} className="bg-zinc-700 text-white" />
                    <Button label="3" onClick={() => input('3')} className="bg-zinc-700 text-white" />
                    <Button label="+" onClick={() => input('+')} className="bg-orange-500 text-white" />

                    <Button label="0" onClick={() => input('0')} className="col-span-2 bg-zinc-700 text-white" />
                    <Button label="." onClick={() => input('.')} className="bg-zinc-700 text-white" />
                    <Button label="=" onClick={calculate} className="bg-orange-500 text-white" />
                </div>
            </div>
        </div>
    );
}

export default Calculator;