import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  inquiryForm: {
    fullName: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
  },
  quoteForm: {
    fullName: '',
    email: '',
    phone: '',
    company: '',
    serviceType: 'export', // 'export' | 'import' | 'sourcing' | 'logistics' | 'customs' | 'supply-chain'
    originCountry: '',
    destinationCountry: '',
    cargoType: 'containerized', // 'containerized' | 'bulk' | 'perishable' | 'hazardous' | 'air-freight'
    cargoWeight: '',
    additionalDetails: '',
  },
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  submittedQuotes: [],
  submittedInquiries: [],
};

export const leadSlice = createSlice({
  name: 'lead',
  initialState,
  reducers: {
    updateInquiryField: (state, action) => {
      const { field, value } = action.payload;
      state.inquiryForm[field] = value;
    },
    resetInquiryForm: (state) => {
      state.inquiryForm = initialState.inquiryForm;
    },
    updateQuoteField: (state, action) => {
      const { field, value } = action.payload;
      state.quoteForm[field] = value;
    },
    resetQuoteForm: (state) => {
      state.quoteForm = initialState.quoteForm;
    },
    setLeadStatus: (state, action) => {
      state.status = action.payload;
    },
    setLeadError: (state, action) => {
      state.error = action.payload;
    },
    submitInquirySuccess: (state) => {
      state.status = 'succeeded';
      state.submittedInquiries.push({ ...state.inquiryForm, id: Date.now(), date: new Date().toISOString() });
      state.inquiryForm = initialState.inquiryForm;
    },
    submitQuoteSuccess: (state) => {
      state.status = 'succeeded';
      state.submittedQuotes.push({ ...state.quoteForm, id: Date.now(), date: new Date().toISOString() });
      state.quoteForm = initialState.quoteForm;
    },
    clearStatus: (state) => {
      state.status = 'idle';
      state.error = null;
    }
  },
});

export const {
  updateInquiryField,
  resetInquiryForm,
  updateQuoteField,
  resetQuoteForm,
  setLeadStatus,
  setLeadError,
  submitInquirySuccess,
  submitQuoteSuccess,
  clearStatus
} = leadSlice.actions;

export default leadSlice.reducer;
