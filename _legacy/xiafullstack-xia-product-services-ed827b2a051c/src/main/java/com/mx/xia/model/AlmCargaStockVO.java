package com.mx.xia.model;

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
public class AlmCargaStockVO {
	
	@JsonProperty("id")
	private int id;
	
	@NotNull
	@JsonProperty("codigoSku")
	private String codigoSku;
	
	@NotNull
	@JsonProperty("desCorta")
	private String desCorta;
	
	@NotNull
	@JsonProperty("stockMin")
	private double stockMin;
	
	@NotNull
	@JsonProperty("stockMax")
	private double stockMax;
	
	@NotNull
	@JsonProperty("stockAct")
	private double stockAct;
	
	@NotNull
	@JsonProperty("facConvert")
	private int facConvert;
	
	@NotNull
	@JsonProperty("idAlm")
	private int idAlm;
	
	@NotNull
	@JsonProperty("idProd")
	private int idProd;

}
