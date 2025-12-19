import { Dimensions } from 'react-native';

//  export const base_url = "https://clicknfix.io/"; 
//  export const api_url = "https://clicknfix.io/api/";
//  export const img_url = "https://clicknfix.io/";

export const base_url = "https://rohanwedspallabi.com/"; 
export const api_url = "https://rohanwedspallabi.com/api/";
export const img_url = "https://rohanwedspallabi.com/public/";

export const chat_icon = img_url + 'chat_icons/patient.png';
export const app_name = "Clicknfix"; 

//Auth
export const customer_app_settings = "customer_app_setting"; 
export const customer_check_phone = "customer/check_phone";
export const customer_login = "customer/login";
export const customer_registration = "customer/register";
export const customer_forget_password = "customer/forget_password";
export const customer_reset_password = "customer/reset_password"; 
export const terms_and_conditions = "get_terms_and_conditions";

//Flow api
export const home = "customer/home";
export const list_service = "customer/service_list"; 

export const get_payment_modes = "customer/get_payment_mode"; 
export const customer_add_address = "customer/add_address"; 
export const customer_update_address = "customer/update_address"; 
export const customer_get_address = "customer/all_addresses"; 
export const customer_edit_address = "customer/update-address"; 
export const customer_delete_address = "customer/delete_address"; 
export const customer_last_active_address = "customer/get_last_active_address";
export const customer_get_faq = "get_faq";
export const customer_privacy_policy = "get_privacy_policy"; 
export const customer_get_profile = "customer/get_profile";
export const customer_profile_picture = "customer/profile_picture";
export const customer_profile_picture_update = "customer/profile_picture_update";
export const customer_profile_update = "customer/profile_update";
export const bookings_list = "customer/get_service_list";
export const booking_details = "customer/get_service_details";
export const status_change = "partner/status_change"; 
export const time_slots = "customer/get_time_slots";
export const search_services = "customer/search_services";

export const service_place_order = "customer/place_service_order";
export const service_check_promo = "customer/check_admin_promo";
export const service_get_promo = "customer/get_admin_promo";
export const service_get_tax = "customer/get_admin_taxes";

//query
export const get_enquiries = "customer/get_enquiries";
export const get_service_categories = "customer/get_service_categories";
export const create_enquiryg = "customer/create_enquiry";

//chat
export const send_message = "send-message";
export const received_message = "received-messages";
export const upload_image = "upload-image";

//Size
export const screenHeight = Math.round(Dimensions.get('window').height);
export const screenWidth = Math.round(Dimensions.get('window').width);
export const height_40 = Math.round(40 / 100 * screenHeight);
export const height_50 = Math.round(50 / 100 * screenHeight);
export const height_60 = Math.round(60 / 100 * screenHeight);
export const height_35 = Math.round(35 / 100 * screenHeight);
export const height_20 = Math.round(20 / 100 * screenHeight);
export const height_30 = Math.round(30 / 100 * screenHeight);
export const height_17 = Math.round(17 / 100 * screenHeight);

//Path
export const login_image = require('.././assets/img/login_image.png');
export const login_image_2 = require('.././assets/img/login_image_2.jpg');
export const logo_with_name = require('.././assets/img/logo.png');
export const location = require('.././assets/img/location.png');
export const promo_apply = require('.././assets/img/apply.png');
export const service = require('.././assets/img/service.png');
export const discount = require('.././assets/img/discount.png');
export const wifi = require('.././assets/img/wifi.jpeg');
export const query = require('.././assets/img/query.png');
export const add_query = require('.././assets/img/add_query.png');
export const add_address = require('.././assets/json/add_address.json');
export const coming_soon_lottie = require('.././assets/json/coming-soon.json');
export const app_update = require(".././assets/json/app_update.json");
export const no_internet = require(".././assets/json/no_internet.json");
export const no_data = require(".././assets/json/no_data.json");
export const no_data_1 = require(".././assets/json/no_data_1.json");
export const query_lottie = require(".././assets/json/query_lottie.json");


//Font Family
export const light  = "Metropolis-Light";
export const regular  = "GoogleSans-Regular";
export const bold  = "Metropolis-Bold";
export const bolder = "GoogleSans-Bold"

//Map
export const GOOGLE_KEY = "AIzaSyAGrW-XyTRbxmwDN5LeUf22tyX22PrZTOc";
export const LATITUDE_DELTA = 0.0150;
export const LONGITUDE_DELTA =0.0152;

//Util
export const month_name  = [
	"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];


