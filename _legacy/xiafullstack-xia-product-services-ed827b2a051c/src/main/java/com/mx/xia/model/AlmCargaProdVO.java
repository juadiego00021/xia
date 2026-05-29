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
public class AlmCargaProdVO {


	@JsonProperty("id")
	private int id;
	
	@NotNull
	@JsonProperty("idAlm")
	private int idAlm;
	
	@NotNull
	@JsonProperty("idProd")
	private int idProd;
	
	@NotNull
	@JsonProperty("codigoSku")
	private String codigoSku;
	
	@NotNull
	@JsonProperty("cantidad")
	private double cantidad;
	
	@NotNull
	@JsonProperty("precioUnitario")
	private double precioUnitario;
}
