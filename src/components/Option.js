import React from 'react';

const Option = ({ option, index, isSelected, onSelect }) => {
  return (
    <div
      className={`option p-4 rounded-md border cursor-pointer transition-colors ${
        isSelected
          ? 'bg-blue-100 border-blue-500'
          : 'bg-white border-gray-300 hover:bg-gray-50'
      }`}
      onClick={onSelect}
    >
      <div className="flex items-center">
        <div
          className={`w-6 h-6 rounded-full border flex items-center justify-center mr-3 ${
            isSelected
              ? 'border-blue-500 bg-blue-500'
              : 'border-gray-400'
          }`}
        >
          {isSelected && (
            <div className="w-3 h-3 rounded-full bg-white"></div>
          )}
        </div>
        <span>{option}</span>
      </div>
    </div>
  );
};

export default Option;