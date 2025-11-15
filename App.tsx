
import React, { useState, useCallback } from 'react';
import CalculatorButton from './components/CalculatorButton';

const App: React.FC = () => {
  const [currentOperand, setCurrentOperand] = useState<string>('0');
  const [previousOperand, setPreviousOperand] = useState<string | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [overwrite, setOverwrite] = useState<boolean>(true);

  const formatOperand = (operand: string | null): string => {
    if (operand === null) return '';
    if (operand.includes('.') && operand.endsWith('0')) {
       // do not remove trailing zeros while typing
    } else {
        const [integer, decimal] = operand.split('.');
        let formattedInteger = new Intl.NumberFormat('en-US', {
            maximumFractionDigits: 0,
        }).format(parseFloat(integer || '0'));
        
        if (decimal != null) {
            return `${formattedInteger}.${decimal}`;
        }
        return formattedInteger;
    }
    return operand;
  };
  
  const displayValue = formatOperand(currentOperand);

  const clear = useCallback(() => {
    setCurrentOperand('0');
    setPreviousOperand(null);
    setOperation(null);
    setOverwrite(true);
  }, []);

  const addDigit = useCallback((digit: string) => {
    if (overwrite) {
      setCurrentOperand(digit);
      setOverwrite(false);
      return;
    }
    if (digit === '0' && currentOperand === '0') return;
    if (digit === '.' && currentOperand.includes('.')) return;
    setCurrentOperand(prev => prev === '0' && digit !== '.' ? digit : prev + digit);
  }, [currentOperand, overwrite]);

  const chooseOperation = useCallback((selectedOperation: string) => {
    if (currentOperand === '0' && previousOperand === null) return;

    if (previousOperand !== null && operation) {
      evaluate();
    }
    
    setOperation(selectedOperation);
    if(currentOperand !== '0' || previousOperand !== null) {
        setPreviousOperand(currentOperand);
    }
    setOverwrite(true);
  }, [currentOperand, previousOperand, operation]);

  const evaluate = useCallback(() => {
    if (operation === null || previousOperand === null) return;
    
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    let computation: number = 0;
    switch (operation) {
      case '+':
        computation = prev + current;
        break;
      case '-':
        computation = prev - current;
        break;
      case '×':
        computation = prev * current;
        break;
      case '÷':
        if (current === 0) {
            setCurrentOperand("Error");
            setPreviousOperand(null);
            setOperation(null);
            setOverwrite(true);
            return;
        }
        computation = prev / current;
        break;
      default:
        return;
    }
    
    const result = computation.toString();
    setCurrentOperand(result);
    setPreviousOperand(null);
    setOperation(null);
    setOverwrite(true);
  }, [operation, previousOperand, currentOperand]);

  const toggleSign = useCallback(() => {
    setCurrentOperand(prev => (parseFloat(prev) * -1).toString());
  }, []);

  const percentage = useCallback(() => {
    setCurrentOperand(prev => (parseFloat(prev) / 100).toString());
  }, []);


  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm mx-auto bg-black rounded-3xl shadow-2xl p-6 space-y-4">
        <div className="bg-black text-white text-right p-4 rounded-lg break-words">
            <div className="text-gray-400 text-2xl h-8">
                {formatOperand(previousOperand)} {operation}
            </div>
            <h1 className="text-6xl font-light" style={{ minHeight: '64px' }}>
                {displayValue}
            </h1>
        </div>
        <div className="grid grid-cols-4 gap-4">
          <CalculatorButton label="AC" onClick={clear} className="bg-gray-400 text-black" />
          <CalculatorButton label="+/-" onClick={toggleSign} className="bg-gray-400 text-black" />
          <CalculatorButton label="%" onClick={percentage} className="bg-gray-400 text-black" />
          <CalculatorButton label="÷" onClick={() => chooseOperation('÷')} className="bg-orange-500 text-white" />
          
          <CalculatorButton label="7" onClick={() => addDigit('7')} />
          <CalculatorButton label="8" onClick={() => addDigit('8')} />
          <CalculatorButton label="9" onClick={() => addDigit('9')} />
          <CalculatorButton label="×" onClick={() => chooseOperation('×')} className="bg-orange-500 text-white" />

          <CalculatorButton label="4" onClick={() => addDigit('4')} />
          <CalculatorButton label="5" onClick={() => addDigit('5')} />
          <CalculatorButton label="6" onClick={() => addDigit('6')} />
          <CalculatorButton label="-" onClick={() => chooseOperation('-')} className="bg-orange-500 text-white" />

          <CalculatorButton label="1" onClick={() => addDigit('1')} />
          <CalculatorButton label="2" onClick={() => addDigit('2')} />
          <CalculatorButton label="3" onClick={() => addDigit('3')} />
          <CalculatorButton label="+" onClick={() => chooseOperation('+')} className="bg-orange-500 text-white" />

          <CalculatorButton label="0" onClick={() => addDigit('0')} className="col-span-2" />
          <CalculatorButton label="." onClick={() => addDigit('.')} />
          <CalculatorButton label="=" onClick={evaluate} className="bg-orange-500 text-white" />
        </div>
      </div>
    </div>
  );
};

export default App;
