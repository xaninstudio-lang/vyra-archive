import React, { createContext, useContext, useState } from 'react';

const AccessContext = createContext();

export const AccessProvider = ({ children }) => {
  const [isAuthorized, setIsAuthorized] = useState(false);

  // OWNER UPDATE: Add emails here that are "Verified" for Lab Access
  const authorizedEmails = ['serika@vyra.com', 'test@disciplined.com'];

  const requestAccess = (email) => {
    if (authorizedEmails.includes(email.toLowerCase())) {
      setIsAuthorized(true);
      return { success: true, message: "CLEARANCE GRANTED. ACCESSING ARCHIVE..." };
    }
    return { success: false, message: "PENDING VERIFICATION. YOU WILL BE NOTIFIED." };
  };

  return (
    <AccessContext.Provider value={{ isAuthorized, requestAccess }}>
      {children}
    </AccessContext.Provider>
  );
};

export const useAccess = () => useContext(AccessContext);