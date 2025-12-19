import React from 'react';
import { StatusBar as Sb } from 'react-native';
import COLORS from '../view/chat/component/Colors';


export function StatusBar(props:any){
	return <Sb
	    barStyle = 'dark-content'
	    hidden = {false}
	    backgroundColor = {COLORS.white}
	    translucent = {false}
	    networkActivityIndicatorVisible = {true}
	 />
}
