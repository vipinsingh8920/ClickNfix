import * as Actions from '../actions/ActionTypes'
import { showError } from '../utils/Message';
const ServiceOrderReducer = (state = { act_del_charge:0, pickup_type:undefined, vendor_type:undefined, vendor_lat:undefined, vendor_lng:undefined, tax_list:[], discount:0, tax:0, sub_total:0, promo:undefined, total:0, delivery_charge:0, cart_items : [], cart_count : undefined, service_id:undefined, service_category_id:undefined, payment_mode : undefined, service_type:undefined}, action) => {

    switch (action.type) {
        case Actions.SERVICE_UPDATE_SERVICE_ID:
            return Object.assign({}, state, {
                service_id: action.data
            });
        case Actions.SERVICE_CATEGORY_ID:
            return Object.assign({}, state, {
                service_category_id: action.data
            });
        case Actions.SERVICE_ADD_TO_CART:
            return Object.assign({}, state, {
                cart_items:action.data,
                cart_count:Object.keys(action.data).length
            });
        case Actions.SERVICE_UPDATE_PICKUP_TYPE:
            return Object.assign({}, state, {
                pickup_type: action.data
            });
        case Actions.SERVICE_TYPE:
            return Object.assign({}, state, {
                service_type: action.data
            });
        case Actions.SERVICE_RESET:
            return Object.assign({}, state, {
                discount:0, 
                service_id: undefined,
                tax:0, 
                cart_count:undefined, 
                cart_items:[], 
                sub_total:0, 
                promo:undefined, 
                total:0, 
                service_category_id: undefined,
                service_type:undefined
            });
        case Actions.SERVICE_UPDATE_SUBTOTAL:
            return Object.assign({}, state, {
                sub_total: action.data
            });
        case Actions.SERVICE_UPDATE_PROMO:
            return Object.assign({}, state, {
                promo: action.data
            });
        case Actions.SERVICE_TAX_LIST:
            return Object.assign({}, state, {
                tax_list: action.data
            });
        case Actions.SERVICE_UPDATE_DELIVERY_CHARGE:
            return Object.assign({}, state, {
                delivery_charge: action.data
            });
        case Actions.SERVICE_UPDATE_PAYMENT_MODE:
            return Object.assign({}, state, {
                payment_mode: action.data
            });
        case Actions.SERVICE_CALCULATE_TOTAL:
            let promo = state.promo;
            let delivery_charge = state.delivery_charge;
    
            if(!promo){
                let net_total = parseFloat(state.sub_total) + parseFloat(delivery_charge);
                let tax = calculate_taxes(state.sub_total,state.tax_list);
                let total = parseFloat(net_total) + parseFloat(tax);
                return Object.assign({}, state, {
                    tax: tax, total : total, act_del_charge:delivery_charge
                });
            }else{
                if(promo.promo_type == 1){
                let subtotal_with_discount = parseFloat(state.sub_total - promo.discount);
                let net_total = parseFloat(subtotal_with_discount) + parseFloat(delivery_charge);
                let tax = calculate_taxes(subtotal_with_discount,state.tax_list);
                let total = parseFloat(net_total) + parseFloat(tax);
                if(total >= 0){
                    return Object.assign({}, state, {
                        tax: tax, total : total, sub_total:state.sub_total, discount:promo.discount, act_del_charge:delivery_charge
                    });
                }else{
                    showError('Sorry this promo is not valid!')
                    let subtotal_with_discount = parseFloat(state.sub_total);
                    let net_total = parseFloat(subtotal_with_discount) + parseFloat(state.delivery_charge);
                    let tax = calculate_taxes(subtotal_with_discount,state.tax_list);
                    let total = net_total + tax;
                    return Object.assign({}, state, {
                        tax: tax, total : total, sub_total:state.sub_total, discount:0, promo:undefined, 
                    });
                }
                }else{
                let discount = (promo.discount /100) * state.sub_total;
                if(discount > promo.max_discount_value){
                    discount = promo.max_discount_value;
                }
                let subtotal_with_discount =  parseFloat(state.sub_total - discount);
                let net_total = parseFloat(subtotal_with_discount) + parseFloat(delivery_charge);
                let tax = calculate_taxes(subtotal_with_discount,state.tax_list);
                let total = parseFloat(net_total) + parseFloat(tax);
                if(total >= 0){
                    return Object.assign({}, state, {
                        tax: tax, total : total, sub_total:state.sub_total, discount:discount, act_del_charge:delivery_charge
                    });
                }else{
                    showError('Sorry this promo is not valid!')
                    let subtotal_with_discount = parseFloat(state.sub_total);
                    let net_total = parseFloat(subtotal_with_discount) + parseFloat(state.delivery_charge);
                    let tax = calculate_taxes(subtotal_with_discount,state.tax_list);
                    let total = net_total + tax;
                    return Object.assign({}, state, {
                        tax: tax, total : total, sub_total:state.sub_total, discount:0, promo:undefined, 
                    });
                }
                }
            }
        default:
            return state;
    }
}

const calculate_taxes = (net_total,tax_list) =>{
    let tax = 0;
    if(tax_list.count == 0){
      return parseFloat(tax).toFixed(2);
    }else{
      tax_list.forEach(function(value) {
          let percentage = (net_total /100) * parseFloat(value.percentage);
          tax = tax + percentage;
      });
      return parseFloat(tax).toFixed(2);
    }
}

export default ServiceOrderReducer;
