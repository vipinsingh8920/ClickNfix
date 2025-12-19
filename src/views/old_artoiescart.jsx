import React, { useState, useEffect } from 'react';
import { StyleSheet, Image, View, SafeAreaView, Text, ScrollView, TouchableOpacity } from 'react-native';
import * as colors from '../assets/css/Colors';
import { bold, regular, discount, img_url, service_get_tax, api_url, service_place_order, promo_apply } from '../config/Constants';
import { useNavigation } from '@react-navigation/native';
import Icon, { Icons } from '../components/Icons';
import { connect } from 'react-redux';
import { serviceUpdatePromo, serviceCalculateTotal, serviceAddToCart, serviceUpdateSubtotal, serviceUpdateTaxList, serviceUpdatePickupType } from '../actions/ServiceOrderActions';
import axios from 'axios';
import Loader  from '../components/Loader';
import { StatusBar } from '../components/StatusBar';
import { showError } from '../utils/Message';

const ServiceCart = (props) => {
  const navigation = useNavigation();
  const [date, setDate] = useState(new Date(1598051730000));
  const [mode, setMode] = useState('date');
  const [pickup_type, setPickupType] = useState(1);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      getTaxList(); 
    }); 
    serviceUpdatePickupType(1)
    return unsubscribe;
    
  },[]);

  const getTaxList = async() =>{ 
    setLoading(true);
    await axios({
      method: 'post', 
      url: api_url + service_get_tax,
    })
    .then(async response => {
      setLoading(false);
      await props.serviceUpdateTaxList(response.data.result);
      props.serviceCalculateTotal();
    })
    .catch(error => {
      setLoading(false);
      console.log(error)
      showError('Sorry something went wrong');
    });
  }

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === 'ios');
    setDate(currentDate);
  };

  const showMode = (currentMode) => {
    setShow(true);
    setMode(currentMode);
  };

  const showDatepicker = () => {
    showMode('date');
  };

  const add_to_cart = async (service_id,service_category_id,service_name,price,service_image) => {
    let cart_items = await props.cart_items;
    let old_item_details = await cart_items[service_id];
    let sub_total = parseFloat(props.sub_total);
    delete cart_items[service_id];
      sub_total = parseFloat(sub_total) - parseFloat(old_item_details.price);
      await props.serviceAddToCart(cart_items);
      await props.serviceUpdateSubtotal(sub_total);
      await props.serviceCalculateTotal();
      if(sub_total == 0){
        await navigation.goBack()
      }
  }

  const place_order = async() =>{
    let data = {
      customer_id:global.id,
      total:props.total,
      discount:props.discount,
      delivery_charge:props.act_del_charge,
      promo_id:props.promo ? props.promo.id : 0,
      sub_total:props.sub_total,
      address_id:props.address.id,
      tax:props.tax,
      items:JSON.stringify(Object.values(props.cart_items)),
    }
    console.log(data)
    navigation.navigate("PaymentMethods", { type : 2, amount : props.total, data:data, route:service_place_order, from:'service_cart' });
  }

  const promo_code = () => {
    navigation.navigate("servicePromoCode");
  }

  const change_address = () =>{
    navigation.navigate("AddressList", { from : 'cart'} )
  }

  const change_pickup = (pickup) =>{
    serviceUpdatePickupType(pickup);
    props.serviceCalculateTotal();
    setPickupType(pickup)
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar/>
      <Loader visible={loading} />
      <ScrollView style={{ padding:10 }} showsVerticalScrollIndicator={false}>
        <View style={{ width:'100%', flexDirection:'row' }}>
          <Text style={{ fontSize:16, color:colors.theme_fg_two, fontFamily:bold }}>Your Items</Text>
          <View style={{ margin:3 }}/>
          <Icon type={Icons.Ionicons} name="cart" style={{ fontSize:20, color:colors.theme_fg_two}} />
        </View>
        <View style={{ margin:10 }}/>
        {props.cart_items.map((row, index) => (
          <View style={{ paddingBottom:20, padding:10, flexDirection:'row' }}> 
            <View style={{ width:'20%', flexDirection:'row', alignItems:'center', justifyContent:'flex-start' }}>
              <View style={{ height:40, width:40 }} >
                <Image style= {{ height: undefined,width: undefined,flex: 1 }} source={{ uri:img_url+row.service_image }} />
              </View>  
            </View>
            <View style={{ width:'55%', alignItems:'flex-start', justifyContent:'center'}}>
              <Text style={{ color:colors.grey, fontFamily:bold, fontSize:14}}>{row.service_name}</Text>
              <View style={{ margin:2 }}/>
              <Text style={{ color:colors.theme_fg_two, fontFamily:bold, fontSize:12}}>{global.currency}{row.price}</Text>
            </View>
            {props.cart_items[row.service_id] != undefined &&
              <TouchableOpacity  onPress={add_to_cart.bind(this,row.service_id,row.service_category_id,row.service_name,row.marked_price,row.service_image)} style={{ backgroundColor:colors.theme_bg_three, width:80, borderWidth:1, borderRadius:5, borderColor:colors.theme_fg, alignItems:'center', justifyContent:'center'}}>
                <Text style={{ fontSize:12, fontFamily:regular, color:colors.theme_fg }}>Remove</Text>
              </TouchableOpacity>
            }
          </View>
        ))}
        {/*<View style={{ flexDirection:'row' }} >
          <FlatList
            data={props.cart_items}
            renderItem={renderItem}
            keyExtractor={item => item.product_name}
          />
        </View>*/}
        {!props.promo ? 
        <View style={{ width:'100%', flexDirection:'row',borderWidth:1,borderColor:colors.light_blue, backgroundColor:colors.light_blue, borderRadius:15, padding:15}}>
          <View style={{ width:'20%', flexDirection:'row', alignItems:'center', justifyContent:'flex-start' }}>
            <View style={{ height:50, width:50 }} >
              <Image style= {{ height: undefined,width: undefined,flex: 1 }} source={ discount } />
            </View>  
          </View>
          <View style={{ width:'55%', alignItems:'flex-start', justifyContent:'center'}}>
            <Text style={{ color:colors.theme_fg, fontFamily:bold, fontSize:15}}>Apply Coupon Code</Text>
            <View style={{ margin:2 }}/>
            <Text style={{ color:colors.grey, fontFamily:regular, fontSize:12}}>Unlock offers with coupon codes</Text>
          </View>
          <TouchableOpacity onPress={promo_code} style={{ width:'25%', alignItems:'center', justifyContent:'center'}}>
            <Text style={{ color:colors.theme_fg, fontFamily:bold, fontSize:14}}>APPLY</Text>
          </TouchableOpacity>
        </View>
        :
        <View style={{ width:'100%', flexDirection:'row',borderWidth:1,borderColor:colors.light_blue, backgroundColor:colors.light_blue, borderRadius:15, padding:15}}>
          <View style={{ width:'20%', flexDirection:'row', alignItems:'center', justifyContent:'flex-start' }}>
            <View style={{ height:50, width:50 }} >
              <Image style= {{ height: undefined,width: undefined,flex: 1 }} source={ promo_apply } />
            </View>  
          </View>
          <View style={{ width:'55%', alignItems:'flex-start', justifyContent:'center'}}>
            <Text style={{ color:colors.success, fontFamily:bold, fontSize:14}}>Code {props.promo.promo_code} applied!</Text>
            <View style={{ margin:2 }}/>
            <Text style={{ color:colors.grey, fontFamily:regular, fontSize:12}}>{props.promo.description}</Text>
          </View>
          <TouchableOpacity onPress={promo_code} style={{ width:'25%', alignItems:'center', justifyContent:'center'}}>
            <Text style={{ color:colors.theme_fg, fontFamily:bold, fontSize:14}}>CHANGE</Text>
          </TouchableOpacity>
        </View>
        }
        <View style={{ margin:10 }}/>
        <Text style={{ fontSize:16, color:colors.theme_fg_two, fontFamily:bold }}>Order Summary</Text>
        <View style={{ margin:5 }}/>
        <View style={{ padding:10 }}>
          <View style={{ width:'100%', flexDirection:'row'}}>
            <View style={{ width:'50%', alignItems:'flex-start', justifyContent:'center'}}>
              <Text style={{ fontSize:14, color:colors.grey, fontFamily:regular }}>Sub Total</Text>
            </View>
            <View style={{ width:'50%', alignItems:'flex-end', justifyContent:'center'}}> 
              <Text style={{ fontSize:14, color:colors.grey, fontFamily:regular }}>{global.currency}{props.sub_total}</Text>
            </View>
          </View>
          <View style={{ margin:10 }} />
          <View style={{ width:'100%', flexDirection:'row'}}>
            <View style={{ width:'50%', alignItems:'flex-start', justifyContent:'center'}}>
              <Text style={{ fontSize:14, color:colors.grey, fontFamily:regular }}>Discount</Text>
            </View>
            <View style={{ width:'50%', alignItems:'flex-end', justifyContent:'center'}}> 
              <Text style={{ fontSize:14, color:colors.grey, fontFamily:regular }}>-{global.currency}{props.discount}</Text>
            </View>
          </View>
          <View style={{ margin:10 }} />
          <View style={{ width:'100%', flexDirection:'row'}}>
            <View style={{ width:'50%', alignItems:'flex-start', justifyContent:'center'}}>
              <Text style={{ fontSize:14, color:colors.grey, fontFamily:regular }}>Convenience Fee</Text>
            </View>
            <View style={{ width:'50%', alignItems:'flex-end', justifyContent:'center'}}> 
              <Text style={{ fontSize:14, color:colors.grey, fontFamily:regular }}>{global.currency}{props.act_del_charge}</Text>
            </View>
          </View>
          <View style={{ margin:10 }} />
          <View style={{ width:'100%', flexDirection:'row'}}>
            <View style={{ width:'50%', alignItems:'flex-start', justifyContent:'center'}}>
              <Text style={{ fontSize:14, color:colors.grey, fontFamily:regular }}>Tax</Text>
            </View>
            <View style={{ width:'50%', alignItems:'flex-end', justifyContent:'center'}}> 
              <Text style={{ fontSize:14, color:colors.grey, fontFamily:regular }}>{global.currency}{props.tax}</Text>
            </View>
          </View>
          <View style={{ margin:10 }} />
          <View style={{ borderBottomWidth:1, borderColor:colors.light_grey, }} />
          <View style={{ margin:10 }} />
          <View style={{ width:'100%', flexDirection:'row'}}>
            <View style={{ width:'50%', alignItems:'flex-start', justifyContent:'center'}}>
              <Text style={{ fontSize:14, color:colors.theme_fg_two, fontFamily:bold }}>Grand Total</Text>
            </View>
            <View style={{ width:'50%', alignItems:'flex-end', justifyContent:'center'}}> 
              <Text style={{ fontSize:14, color:colors.theme_fg_two, fontFamily:bold }}>{global.currency}{props.total}</Text>
            </View>
          </View>
          <View style={{ margin:10 }} />
          <View style={{ borderBottomWidth:1, borderColor:colors.light_grey }} />
          <View style={{ margin:5 }}/>
        </View>
        <View style={{ margin:10 }} />
        {props.address &&
          <View style={{width:'100%', flexDirection:'row',borderWidth:1,borderColor:colors.light_blue, backgroundColor:colors.light_blue, borderRadius:15, padding:15}}>
            <View style={{ width:'15%',justifyContent:'center', alignItems:'flex-start' }}>
              <Icon type={Icons.Ionicons} name="location" style={{ fontSize:30, color:colors.theme_fg }} />
            </View>  
            <View style={{ width:'65%', justifyContent:'flex-start', alignItems:'flex-start'}}>
              <Text numberOfLines={2} ellipsizeMode='tail' style={{ fontFamily:regular, fontSize:12, color:colors.theme_fg_two}}>{props.address.address}</Text>   
            </View>
            <View style={{ width:'20%',justifyContent:'center', alignItems:'flex-end'}}>
              <TouchableOpacity onPress={change_address}>
                <Text style={{ color:colors.theme_fg, fontFamily:bold, fontSize:12 }}>CHANGE</Text>
              </TouchableOpacity>
            </View>  
          </View>
        }
        <View style={{ margin:50 }} />
        </ScrollView>
        
        {/*<View style={{ padding:10 }}>
          <CardView
            cardElevation={2}
            cardMaxElevation={5}
            cornerRadius={10}>
            <TouchableOpacity onPress={showDatepicker} style={{ width:'100%', flexDirection:'row',borderWidth:1,borderColor:colors.light_blue, backgroundColor:colors.light_blue, borderRadius:10, padding:10}}>
              <View style={{ width:'100%', alignItems:'center', justifyContent:'center', flexDirection:'row'}}>
                <Icon type={Icons.Ionicons} name="today" style={{ fontSize:20, color:colors.theme_fg }} />
                <View style={{ margin:3 }} />
                <Text style={{ color:colors.theme_fg, fontFamily:bold, fontSize:14}}>Choose Expected Delivery Date</Text>
              </View>
            </TouchableOpacity>
          </CardView>
        </View>
        <View>
          {show && (
            <DateTimePicker
              testID="dateTimePicker"
              value={date}
              mode={mode}
              is24Hour={true}
              display="default"
              onChange={onChange}
            />
          )}
        </View>*/}
      
      {props.address ? 
        <TouchableOpacity activeOpacity={1} onPress={place_order} style={{ height:40, position:'absolute', bottom:10, width:'100%', backgroundColor:colors.theme_bg, padding:10, alignItems:'center', justifyContent:'center', width:'90%', marginLeft:'5%', borderRadius:10}}>
          <Text style={{ fontFamily:bold, color:colors.theme_fg_three, fontSize:16}}>
              Place Order
          </Text>
        </TouchableOpacity>
      :
        <TouchableOpacity activeOpacity={1} onPress={change_address} style={{ height:40, position:'absolute', bottom:10, width:'100%', backgroundColor:colors.theme_bg, padding:10, alignItems:'center', justifyContent:'center', width:'90%', marginLeft:'5%', borderRadius:10}}>
          <Text style={{ fontFamily:bold, color:colors.theme_fg_three, fontSize:16}}>
              Select Address
          </Text>
        </TouchableOpacity>
      }
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:colors.theme_fg_three,
  }
});

function mapStateToProps(state){
  return{
    cart_items : state.service_order.cart_items,
    cart_count : state.service_order.cart_count,
    sub_total : state.service_order.sub_total,
    promo : state.service_order.promo,
    discount : state.service_order.discount,
    total : state.service_order.total,
    tax : state.service_order.tax,
    act_del_charge : state.service_order.act_del_charge,
    address : state.current_location.address,
  };
}

const mapDispatchToProps = (dispatch) => ({
  serviceAddToCart: (data) => dispatch(serviceAddToCart(data)),
  serviceUpdateSubtotal: (data) => dispatch(serviceUpdateSubtotal(data)),
  serviceUpdatePromo: (data) => dispatch(serviceUpdatePromo(data)),
  serviceCalculateTotal: () => dispatch(serviceCalculateTotal()),
  serviceUpdateTaxList: (data) => dispatch(serviceUpdateTaxList(data)),
  serviceUpdatePickupType: (data) => dispatch(serviceUpdatePickupType(data)),
});

export default connect(mapStateToProps,mapDispatchToProps)(ServiceCart);