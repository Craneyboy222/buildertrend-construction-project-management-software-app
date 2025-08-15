import React, { useState } from 'react';
import Stepper from './Stepper';
import { Button } from '@mui/material';

interface WizardProps {
  steps: string[];
  children: React.ReactNode[];
}

const Wizard: React.FC<WizardProps> = ({ steps, children }) => {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  return (
    <div>
      <Stepper steps={steps} activeStep={activeStep} />
      <div>{children[activeStep]}</div>
      <div>
        <Button disabled={activeStep === 0} onClick={handleBack}>
          Back
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handleNext}
          disabled={activeStep === steps.length - 1}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default Wizard;
