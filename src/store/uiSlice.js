import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  mobileMenuOpen: false,
  quoteModalOpen: false,
  activeSection: 'hero',
  navbarSolid: false,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    setMobileMenuOpen: (state, action) => {
      state.mobileMenuOpen = action.payload;
    },
    toggleQuoteModal: (state) => {
      state.quoteModalOpen = !state.quoteModalOpen;
    },
    setQuoteModalOpen: (state, action) => {
      state.quoteModalOpen = action.payload;
    },
    setActiveSection: (state, action) => {
      state.activeSection = action.payload;
    },
    setNavbarSolid: (state, action) => {
      state.navbarSolid = action.payload;
    },
  },
});

export const {
  toggleMobileMenu,
  setMobileMenuOpen,
  toggleQuoteModal,
  setQuoteModalOpen,
  setActiveSection,
  setNavbarSolid,
} = uiSlice.actions;

export default uiSlice.reducer;
