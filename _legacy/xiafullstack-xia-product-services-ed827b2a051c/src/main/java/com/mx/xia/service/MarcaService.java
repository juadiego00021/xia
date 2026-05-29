package com.mx.xia.service;

import javax.servlet.http.HttpServletRequest;

import org.springframework.http.ResponseEntity;

import com.mx.xia.model.LuMarcaVO;
import com.mx.xia.model.response.XiaMarcaResponse;
import com.mx.xia.model.response.XiaMarcaListResponse;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.model.response.XiaPresentacionResponse;

public interface MarcaService {

	ResponseEntity<XiaMarcaListResponse> getListUser(HttpServletRequest request);
	ResponseEntity<XiaMarcaResponse> savePermiso(LuMarcaVO input, HttpServletRequest request);
	ResponseEntity<XiaRemoveResponse> removeUser(LuMarcaVO inpu, HttpServletRequest requestt);
}
