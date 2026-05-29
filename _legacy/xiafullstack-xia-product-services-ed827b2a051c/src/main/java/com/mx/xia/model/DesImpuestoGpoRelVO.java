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
public class DesImpuestoGpoRelVO {
	
	@JsonProperty("idGpo")
	private int idGpo;
	
	@NotNull
	@JsonProperty("nombreGpo")
	private String nombreGpo;
	
	@NotNull
	@JsonProperty("descripcionGpo")
	private String descripcionGpo;
	
	@NotNull
	@JsonProperty("flag")
	private int flag;
	
	@JsonProperty("idImpuesto")
	private int idImpuesto;
	
	@NotNull
	@JsonProperty("tipoImpuesto")
	private String tipoImpuesto;
	
	@NotNull
	@JsonProperty("descripcionImp")
	private String descripcionImp;
//	
	@NotNull
	@JsonProperty("claveImpuesto")
	private String claveImpuesto;
	
	@NotNull
	@JsonProperty("porcentaje")
	private double porcentaje;
	
	@NotNull
	@JsonProperty("aplicacion")
	private String aplicacion;

}