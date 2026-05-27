import {defineStore} from "pinia";

const userIDJsonPrivate = defineStore("userIDJson", {
    state: () => ({
        id: 0,
        username: "",
        data: {
            qq: 0
        },
    }),
    actions: {
        setId(newId) {
            this.id = newId
        },
        setUsername(newUsername) {
            this.username = newUsername
        },
        setData(newData) {
            this.data = newData
        }
    },
    persist: true
})

export const userIDData = userIDJsonPrivate()