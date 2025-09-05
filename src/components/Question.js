import React from 'react';
import Option from './Option';

const Question = ({ question, selectedOption, onOptionSelect }) => {
  return (
    <div className="question-container mb-6">
      <h2 className="text-xl font-semibold mb-4">{question.text}</h2>
      <div className="options-container space-y-2">
        {question.options.map((option, index) => (
          <Option
            key={index}
            option={option}
            index={index}
            isSelected={selectedOption === index}
            onSelect={() => onOptionSelect(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Question;