import * as ActionTypes from './ActionTypes';

export const serviceAddToCart = (data) => ({
    type: ActionTypes.SERVICE_ADD_TO_CART,
    data: data
})

export const serviceReset = () => ({
    type: ActionTypes.SERVICE_RESET,
})

export const serviceUpdateSubtotal = (data) => ({
    type: ActionTypes.SERVICE_UPDATE_SUBTOTAL,
    data: data
})

export const serviceUpdatePromo = (data) => ({
    type: ActionTypes.SERVICE_UPDATE_PROMO,
    data: data
})

export const serviceCalculateTotal = () => ({
    type: ActionTypes.SERVICE_CALCULATE_TOTAL,
})

export const serviceUpdateTaxList = (data) => ({
    type: ActionTypes.SERVICE_TAX_LIST,
    data: data
})

export const serviceType = (data) => ({
    type: ActionTypes.SERVICE_TYPE,
    data: data
})

export const serviceUpdateDeliveryCharge = (data) => ({
    type: ActionTypes.SERVICE_UPDATE_DELIVERY_CHARGE,
    data: data
})

export const serviceUpdatePaymentMode = (data) => ({
    type: ActionTypes.SERVICE_UPDATE_PAYMENT_MODE,
    data: data
})

export const serviceUpdatePickupType = (data) => ({
    type: ActionTypes.SERVICE_UPDATE_PICKUP_TYPE,
    data: data
})

export const serviceUpdateServiceId = (data) => ({
    type: ActionTypes.SERVICE_UPDATE_SERVICE_ID,
    data: data
})

export const serviceCategoryId = (data) => ({
    type: ActionTypes.SERVICE_CATEGORY_ID,
    data: data
})
