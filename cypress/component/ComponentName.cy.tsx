// Import Cypress commands for component testing
import { mount } from 'cypress/react';
import App from './../../src/App';

describe('Execute App component tests E2E', () => {
  it('Click button vite', () => {
    
    //! Monta el componente a testear
    mount(<App />);
    cy.get("#logo-vite").click();
  });
});

describe('Execute App component tests E2E', () => {
  it('Click button react', () => {
    mount(<App />);
    cy.get("#logo-react").click();
  });
});