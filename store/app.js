import { reactive } from 'vue'

export const appState = reactive({
  account: '',
  pendingAccounts: [],
  profile: { idCard: '', realName: '', gender: '', company: '', department: '', position: '' }
})
