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
public class LuSubUnidadVO {

	@JsonProperty("id")
	private int id;
	
	@JsonProperty("proundCodigo")
	@NotNull
	private String proundCodigo;
	
	@JsonProperty("proundDescripcion")
	@NotNull
	private String proundDescripcion;
	
	@JsonProperty("sControl")
	@NotNull
	private int sControl;
	
	@JsonProperty("sFecha")
	@NotNull
	private Date sFecha;
	
	@JsonProperty("sUsuario")
	@NotNull
	private String sUsuario;
	
}
