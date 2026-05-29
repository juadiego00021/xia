package com.mx.xia.service;

import javax.servlet.http.HttpServletRequest;

import org.springframework.http.ResponseEntity;

import com.mx.xia.model.LuSubUnidadVO;
import com.mx.xia.model.LuUnidadVO;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.model.response.XiaSubUnidadListResponse;
import com.mx.xia.model.response.XiaSubUnidadResponse;
import com.mx.xia.model.response.XiaUnidadListResponse;
import com.mx.xia.model.response.XiaUnidadResponse;

public interface SubUnidadService {

	ResponseEntity<XiaSubUnidadListResponse> getListUnidad(HttpServletRequest request);
	ResponseEntity<XiaSubUnidadResponse> saveUnidad(LuSubUnidadVO input, HttpServletRequest request);
	ResponseEntity<XiaRemoveResponse> removeUnidad(LuSubUnidadVO inpu, HttpServletRequest requestt);
}
