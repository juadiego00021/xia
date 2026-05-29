package com.mx.xia.service;

import javax.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;

import com.mx.xia.model.LuFabricanteVO;
import com.mx.xia.model.response.XiaFabricanteListResponse;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.model.response.XiaFabricanteResponse;

public interface FabricanteServices {
	
	ResponseEntity<XiaFabricanteListResponse> getListFabricante(HttpServletRequest request);
	ResponseEntity<XiaFabricanteResponse> saveFabricante(LuFabricanteVO input, HttpServletRequest request);
	ResponseEntity<XiaRemoveResponse> removeFabricante(LuFabricanteVO inpu, HttpServletRequest requestt);
	ResponseEntity<XiaFabricanteResponse> updateFabricante(LuFabricanteVO input, HttpServletRequest request);

}
