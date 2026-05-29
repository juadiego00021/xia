package com.mx.xia.service;

import javax.servlet.http.HttpServletRequest;

import org.springframework.http.ResponseEntity;

import com.mx.xia.model.LuPresentacionVO;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.model.response.XiaPresentacionResponse;
import com.mx.xia.model.response.XiaPresentacionListResponse;
import com.mx.xia.model.response.XiaFabricanteResponse;


public interface PresentacionService {

	ResponseEntity<XiaPresentacionListResponse> getListPresentaciones(HttpServletRequest request);
	ResponseEntity<XiaPresentacionResponse> savePresentacion(LuPresentacionVO input, HttpServletRequest request);
	ResponseEntity<XiaRemoveResponse> removePresentacion(LuPresentacionVO inpu, HttpServletRequest requestt);
}
