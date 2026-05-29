package com.mx.xia.model;

import java.util.Date;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Null;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Generated;
import lombok.NoArgsConstructor;


@AllArgsConstructor
@NoArgsConstructor
@Data
@Generated
public class LuProductoVO {
	
	@JsonProperty("id")
	private int id;
	
	@NotNull
	@JsonProperty("producCodigo")
	private String producCodigo;
	
	@NotNull
	@JsonProperty("producDescripcion")
	private String producDescripcion;
	
	@NotNull
	@JsonProperty("producDesccorta")
	private String producDesccorta;
	
	@NotNull
	@JsonProperty("idUnidadMedida")	
	private int idUnidadMedida;
	
	@NotNull
	@JsonProperty("producIva")
	private double producIva;
	
	@NotNull
	@JsonProperty("producIeps")
	private double producIeps;
	
	@NotNull
	@JsonProperty("producPzaxund")
	private double producPzaxund;
	
	@NotNull
	@JsonProperty("existencia")
	private double existencia;
	
	@NotNull
	@JsonProperty("stockMin")
	private double stockMin;
	
	@NotNull
	@JsonProperty("stockMax")
	private double stockMax;
	
	@NotNull
	@JsonProperty("producFactconver1")
	private double producFactconver1;
	
	@NotNull
	@JsonProperty("producFactconver2")
	private double producFactconver2;
	
	@NotNull
	@JsonProperty("producFactconver3")
	private double producFactconver3;
	
	@NotNull
	@JsonProperty("producCodbarras")
	private String producCodbarras;
	
	@NotNull
	@JsonProperty("idFabricante")
	private int idFabricante;
	
	@NotNull
	@JsonProperty("idMarca")
	private int idMarca;
	
	@NotNull
	@JsonProperty("idPresentacion")
	private int idPresentacion;
	
	@NotNull
	@JsonProperty("idSegmento")
	private int idSegmento;
	
	
	@NotNull
	@JsonProperty("sControl")
	private int sControl;
	
	@NotNull
	@JsonProperty("sFecha")
	private Date sFecha;
	
	@NotNull
	@JsonProperty("url")
	private String url;
	
	@NotNull
	@JsonProperty("idSubUnidadMedida")
	private int idSubUnidadMedida;
	
	@NotNull
	@JsonProperty("sUsuario")
	private String sUsuario;
	

	@JsonProperty("LuFabricanteVO")
	private LuFabricanteVO luFabricanteVO;

	@JsonProperty("LuMarcaVO")
	private LuMarcaVO luMarcaVO;
	
	@JsonProperty("LuPresentacionVO")
	private LuPresentacionVO LuPresentacionVO;
	
	@JsonProperty("LuSegmentoVO")
	private LuSegmentoVO LuSegmentoVO;
	
	@JsonProperty("LuUnidadVO")
	private LuUnidadVO luUnidadVO;
	
	@JsonProperty("LuSubUnidadVO")
	private LuSubUnidadVO luSubUnidadVO;
}