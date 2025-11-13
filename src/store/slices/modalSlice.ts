import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface ModalState {
  isSignupModalOpen: boolean
  openInLoginMode: boolean
  redirectUrl: string | null
}

interface ModalPayload {
  redirectUrl?: string | null
}

const initialState: ModalState = {
  isSignupModalOpen: false,
  openInLoginMode: false,
  redirectUrl: null
}

const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openSignupModal: (state, action: PayloadAction<ModalPayload | undefined>) => {
      console.log("hi", state.isSignupModalOpen)
      state.isSignupModalOpen = true
      state.openInLoginMode = false
      state.redirectUrl = action.payload?.redirectUrl || null
      console.log("hi", state.isSignupModalOpen)
    },
    openLoginModal: (state, action: PayloadAction<ModalPayload | undefined>) => {
      state.isSignupModalOpen = true
      state.openInLoginMode = true
      state.redirectUrl = action.payload?.redirectUrl || null
    },
    closeSignupModal: (state) => {
            console.log('🔴🔴🔴 CLOSING MODAL - WHO DID THIS? 🔴🔴🔴');

      state.isSignupModalOpen = false
      state.openInLoginMode = false
      state.redirectUrl = null
    },
    toggleSignupModal: (state) => {
      state.isSignupModalOpen = !state.isSignupModalOpen
    }
  }
})

export const { openSignupModal, openLoginModal, closeSignupModal, toggleSignupModal } = modalSlice.actions
export default modalSlice.reducer
