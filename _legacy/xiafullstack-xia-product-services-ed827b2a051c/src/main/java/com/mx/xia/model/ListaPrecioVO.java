package com.mx.xia.model;

import java.util.Date;

import javax.validation.constraints.NotNull;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Generated;
import lombok.NoArgsConstructor;


@AllArgsConstructor
@NoArgsConstructor
@Data
@Generated
public class ListaPrecioVO {

	@JsonProperty("idListaPrecio")
	private int idListaPrecio;
	
	@NotNull
	@JsonProperty("idproducto")
	private int idproducto;
	
	@NotNull
	@JsonProperty("precioCosto")
	private double precioCosto;
	
	@NotNull
	@JsonProperty("precioVta")
	private double precioVta;
	
	@NotNull
	@JsonProperty("porcentajeDescuento")
	private double porcentajeDescuento;
	
	@NotNull
	@JsonProperty("importeDescuento")
	private double importeDescuento;
	
	@NotNull
	@JsonProperty("sControl")
	private int sControl;
	
	@NotNull
	@JsonProperty("sFecha")
	private Date sFecha;
	
	@NotNull
	@JsonProperty("sUsuario")
	private String sUsuario;
	
	@NotNull
	@JsonProperty("luProductoVO")
	private LuProductoVO luProductoVO;
	
}
