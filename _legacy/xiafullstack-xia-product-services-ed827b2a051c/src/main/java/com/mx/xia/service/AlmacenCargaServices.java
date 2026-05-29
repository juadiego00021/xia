package com.mx.xia.service;

import java.util.Date;

import javax.servlet.http.HttpServletRequest;

import org.springframework.http.ResponseEntity;

import com.mx.xia.model.UserAlmacenVO;
import com.mx.xia.model.response.XiaAlmCargaRequest;
import com.mx.xia.model.response.XiaAlmCargaResponse;
import com.mx.xia.model.response.XiaAlmMovimientoCargaResponse;
import com.mx.xia.model.response.XiaAlmStockCargaResponse;
import com.mx.xia.model.response.XiaListUserAlmacenResponse;
import com.mx.xia.model.response.XiaUserAlmacenResponse;
import com.mx.xia.model.response.XiaAlmMovimientoResponse;

public interface AlmacenCargaServices {
	
	ResponseEntity<XiaAlmCargaResponse> saveAlmCarga(XiaAlmCargaRequest input, HttpServletRequest request);
	ResponseEntity<XiaAlmStockCargaResponse> getAlmStock(int input, HttpServletRequest request);
	ResponseEntity<XiaAlmMovimientoResponse> getMovientosAlm(int input, HttpServletRequest request);
	ResponseEntity<XiaAlmMovimientoResponse> getMovientosAlmXDate(int input, String date1, String date2, HttpServletRequest request);
	ResponseEntity<XiaAlmMovimientoCargaResponse> getDetalleMovientosAlm(int input, HttpServletRequest request);
	ResponseEntity<XiaListUserAlmacenResponse> getUsuarioAlmacen(int input, HttpServletRequest request);
	ResponseEntity<XiaUserAlmacenResponse> saveUsuarioAlmacen(UserAlmacenVO input, HttpServletRequest request);
	ResponseEntity<XiaUserAlmacenResponse> removeUsuarioAlmacen(UserAlmacenVO inpu, HttpServletRequest requestt);
	ResponseEntity<XiaAlmStockCargaResponse> getAlmStockXId(int idProd, HttpServletRequest request);
	ResponseEntity<XiaAlmStockCargaResponse> updateAlmStatusCarga(int idCarga, int status, HttpServletRequest request);

}
