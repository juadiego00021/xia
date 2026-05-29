package com.mx.xia.service;

import javax.servlet.http.HttpServletRequest;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;

import com.mx.xia.model.ImpuestoGpoRelVO;
import com.mx.xia.model.ImpuestoGpoVO;
import com.mx.xia.model.ImpuestoProdGpoVO;
import com.mx.xia.model.ImpuestoVO;
import com.mx.xia.model.ListaPrecioVO;
import com.mx.xia.model.LuProductoVO;
import com.mx.xia.model.response.XiaImpuestoResponse;
import com.mx.xia.model.response.XiaListPrecioListResponse;
import com.mx.xia.model.response.XiaListPrecioResponse;
import com.mx.xia.model.response.XiaRemoveResponse;

public interface ImpuestoService {

	ResponseEntity<XiaImpuestoResponse> getListaImpuesto(HttpServletRequest request);
	ResponseEntity<XiaImpuestoResponse> getListaGrupos(HttpServletRequest request);
	ResponseEntity<XiaImpuestoResponse> saveImpuesto(ImpuestoVO input, HttpServletRequest request);
	ResponseEntity<XiaImpuestoResponse> saveGrupo(ImpuestoGpoVO inpu, HttpServletRequest requestt);
	ResponseEntity<XiaImpuestoResponse> saveGrpRel(ImpuestoGpoRelVO input, HttpServletRequest request);
	ResponseEntity<XiaImpuestoResponse> saveProdGpo(ImpuestoProdGpoVO input, HttpServletRequest request);
	ResponseEntity<XiaImpuestoResponse> getListImpuestoProd(@RequestBody ImpuestoVO input, HttpServletRequest request);

}
