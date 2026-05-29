package com.mx.xia.service;

import javax.servlet.http.HttpServletRequest;

import org.springframework.http.ResponseEntity;
import com.mx.xia.model.LuUnidadVO;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.model.response.XiaUnidadListResponse;
import com.mx.xia.model.response.XiaUnidadResponse;

public interface UnidadService {

	ResponseEntity<XiaUnidadListResponse> getListUnidad(HttpServletRequest request);
	ResponseEntity<XiaUnidadResponse> saveUnidad(LuUnidadVO input, HttpServletRequest request);
	ResponseEntity<XiaRemoveResponse> removeUnidad(LuUnidadVO inpu, HttpServletRequest requestt);
}
