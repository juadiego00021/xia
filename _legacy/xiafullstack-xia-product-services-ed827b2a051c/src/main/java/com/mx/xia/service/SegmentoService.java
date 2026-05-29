package com.mx.xia.service;

import javax.servlet.http.HttpServletRequest;

import org.springframework.http.ResponseEntity;
import com.mx.xia.model.LuSegmentoVO;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.model.response.XiaSegmentoListResponse;
import com.mx.xia.model.response.XiaSegmentoResponse;

public interface SegmentoService {

	ResponseEntity<XiaSegmentoListResponse> getListSegmento(HttpServletRequest request);
	ResponseEntity<XiaSegmentoResponse> saveSegmento(LuSegmentoVO input, HttpServletRequest request);
	ResponseEntity<XiaRemoveResponse> removeUser(LuSegmentoVO inpu, HttpServletRequest requestt);
}
