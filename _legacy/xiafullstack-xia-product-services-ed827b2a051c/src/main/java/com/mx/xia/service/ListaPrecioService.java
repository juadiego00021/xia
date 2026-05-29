package com.mx.xia.service;

import javax.servlet.http.HttpServletRequest;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;

import com.mx.xia.model.ListaPrecioVO;
import com.mx.xia.model.LuProductoVO;
import com.mx.xia.model.response.XiaListPrecioListResponse;
import com.mx.xia.model.response.XiaListPrecioResponse;
import com.mx.xia.model.response.XiaRemoveResponse;

public interface ListaPrecioService {

	ResponseEntity<XiaListPrecioListResponse> getListaPrecio(HttpServletRequest request);
	ResponseEntity<XiaListPrecioResponse> saveListaPrecio(ListaPrecioVO input, HttpServletRequest request);
	ResponseEntity<XiaRemoveResponse> removeListaPrecio(ListaPrecioVO inpu, HttpServletRequest requestt);
	ResponseEntity<XiaListPrecioListResponse> getListPrecioProducts(LuProductoVO input, HttpServletRequest request);
	ResponseEntity<XiaListPrecioResponse> getPrecioById(@RequestBody ListaPrecioVO input, HttpServletRequest requestt);

}
