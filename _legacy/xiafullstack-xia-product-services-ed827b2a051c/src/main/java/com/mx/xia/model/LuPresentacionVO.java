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
public class LuPresentacionVO {
	
	@JsonProperty("id")
	private int id;
	
	@NotNull
	@JsonProperty("propreCodigo")
	private String propreCodigo;
	
	@NotNull
	@JsonProperty("propreDescripcion")
	private String propreDescripcion;
	
	@NotNull
	@JsonProperty("sControl")
	private int sControl;
	
	@NotNull
	@JsonProperty("sFecha")
	private Date sFecha;
	
	@NotNull
	@JsonProperty("sUsuario")
	private String sUsuario;

}
