/**
 * Quanto App Page
 * Loads the Quanto app in an iframe
 */

import React from 'react';
import IframeContainer from '../components/layout/IframeContainer';

export default function QuantoApp() {
  return (
    <IframeContainer
      appUrl="https://quanto.pages.dev"
      appName="Quanto"
    />
  );
}
