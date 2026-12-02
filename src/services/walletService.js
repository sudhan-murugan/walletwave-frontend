import api from './api.js'

export const fetchWallet = async () => (await api.get('/wallet')).data.wallet
export const searchUser = async (email) => (await api.get('/users/search', { params: { email } })).data.user
export const updateMe = async (data) => (await api.put('/users/me', data)).data.user

// If no reply arrives, the server may still have moved the money. Saying "failed,
// try again" could make the user pay twice, so tell them to check first.
async function moveMoney(url, data) {
  try {
    return (await api.post(url, data)).data
  } catch (err) {
    if (!err.response || err.response.status >= 502) {
      err.userMessage = 'We could not confirm whether this went through. Check your balance before trying again.'
    }
    throw err
  }
}

export const topUp = (data) => moveMoney('/wallet/topup', data)
export const sendMoney = (data) => moveMoney('/transfers', data)
