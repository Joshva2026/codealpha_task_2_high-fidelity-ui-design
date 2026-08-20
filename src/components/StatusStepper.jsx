import React from 'react';
import { CheckIcon } from './Icons';

const StatusStepper = ({ currentStep, steps }) => {
  return (
    <div className="stepper">
      {steps.map((step, index) => {
        const isDone = index < currentStep;
        const isActive = index === currentStep;
        const isUpcoming = index > currentStep;

        let statusClass = 'upcoming';
        if (isDone) statusClass = 'done';
        if (isActive) statusClass = 'active';

        return (
          <div key={index} className="stepper-step">
            <div className={`step-indicator ${statusClass}`}>
              {isDone ? (
                <CheckIcon color="#FFFFFF" size={12} />
              ) : (
                <span>{index + 1}</span>
              )}
            </div>
            <div className={`step-label ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}`}>
              {step}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatusStepper;
