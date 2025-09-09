import React from 'react';
import { UseDisclosureReturnValue } from '../interfaces/useDisclosure';

export const useDisclosure = (defaultIsOpen: boolean = false): UseDisclosureReturnValue => {
  const [isOpen, setIsOpen] = React.useState(defaultIsOpen);

  const onOpen = React.useCallback(() => {
    setIsOpen(true);
  }, []);

  const onClose = React.useCallback(() => {
    setIsOpen(false);
  }, []);

  const onToggle = React.useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return {
    isOpen,
    onOpen,
    onClose,
    onToggle,
  };
};
