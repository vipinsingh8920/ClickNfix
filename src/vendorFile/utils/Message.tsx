import {showMessage} from "react-native-flash-message";

const showError = (message:any) => {
    showMessage({
        type: 'danger',
        icon: 'auto',
        message
    })
}

const showSuccess = (message:any) => {
    showMessage({
        type: 'success',
        icon: 'auto',
        message
    })
}

export {
    showError, 
    showSuccess
}