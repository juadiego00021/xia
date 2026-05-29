package com.mx.xia.entity;

import java.util.Date;

import javax.persistence.CascadeType;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.mx.xia.model.LuUnidadVO;


@Entity  
@Table(name = "lu_producto", schema="system_xia_transactional")
public class LuProductoEntity {

	private int id;
	private String producCodigo;
	private String producDescripcion;
	private String producDesccorta;
	private int idUnidadMedida;
	private double producIva;
	private double producIeps;
	private double producPzaxund;
	private double existencia;
	private double stockMin;
	private double stockMax;
	private double producFactconver1;
	private double producFactconver2;
	private double producFactconver3;
	private String producCodbarras;
	private int idFabricante;
	private int idMarca;
	private int idPresentacion;
	private int idSegmento;
	private int sControl;
	private Date sFecha;
	private String sUsuario;
	private String url;
	private int idSubUnidadMedida;
	
	
	@Id
	@Column(name = "id")			   
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	
	@Column(name = "produc_codigo")
	public String getProducCodigo() {
		return producCodigo;
	}
	public void setProducCodigo(String producCodigo) {
		this.producCodigo = producCodigo;
	}
	
	@Column(name = "produc_descripcion")
	public String getProducDescripcion() {
		return producDescripcion;
	}
	public void setProducDescripcion(String producDescripcion) {
		this.producDescripcion = producDescripcion;
	}
	
	@Column(name = "produc_desccorta")
	public String getProducDesccorta() {
		return producDesccorta;
	}
	public void setProducDesccorta(String producDesccorta) {
		this.producDesccorta = producDesccorta;
	}
	
//	@JsonBackReference
//	@ManyToOne(fetch = FetchType.EAGER, cascade = CascadeType.ALL)
//	@JoinColumn(name = "id_unidad_medida", insertable = false, updatable = false, nullable = false)
//	public LuUnidadVO getUnidad() {
//		return unidad;
//	}
//	public void setUnidad(LuUnidadVO unidad) {
//		this.unidad = unidad;
//	}idUnidadMedida
//	
	
	@Column(name = "idUnidadMedida")
	public int getIdUnidadMedida() {
		return idUnidadMedida;
	}
	public void setIdUnidadMedida(int idUnidadMedida) {
		this.idUnidadMedida = idUnidadMedida;
	}
	
	@Column(name = "producIva")
	public double getProducIva() {
		return producIva;
	}
	public void setProducIva(double producIva) {
		this.producIva = producIva;
	}
	
	@Column(name = "produc_ieps")
	public double getProducIeps() {
		return producIeps;
	}
	public void setProducIeps(double producIeps) {
		this.producIeps = producIeps;
	}
	
	@Column(name = "produc_pzaxund")
	public double getProducPzaxund() {
		return producPzaxund;
	}
	public void setProducPzaxund(double producPzaxund) {
		this.producPzaxund = producPzaxund;
	}
	
	@Column(name = "existencia")
	public double getExistencia() {
		return existencia;
	}
	public void setExistencia(double existencia) {
		this.existencia = existencia;
	}
	
	@Column(name = "stock_min")
	public double getStockMin() {
		return stockMin;
	}
	public void setStockMin(double stockMin) {
		this.stockMin = stockMin;
	}
	
	@Column(name = "stock_max")
	public double getStockMax() {
		return stockMax;
	}
	public void setStockMax(double stockMax) {
		this.stockMax = stockMax;
	}
	
	@Column(name = "produc_factconver1")
	public double getProducFactconver1() {
		return producFactconver1;
	}
	public void setProducFactconver1(double producFactconver1) {
		this.producFactconver1 = producFactconver1;
	}
	
	@Column(name = "produc_factconver2")
	public double getProducFactconver2() {
		return producFactconver2;
	}
	public void setProducFactconver2(double producFactconver2) {
		this.producFactconver2 = producFactconver2;
	}
	
	@Column(name = "produc_factconver3")
	public double getProducFactconver3() {
		return producFactconver3;
	}
	public void setProducFactconver3(double producFactconver3) {
		this.producFactconver3 = producFactconver3;
	}
	
	@Column(name = "produc_codbarras")
	public String getProducCodbarras() {
		return producCodbarras;
	}
	public void setProducCodbarras(String producCodbarras) {
		this.producCodbarras = producCodbarras;
	}
	
	@Column(name = "id_fabricante")
	public int getIdFabricante() {
		return idFabricante;
	}
	public void setIdFabricante(int idFabricante) {
		this.idFabricante = idFabricante;
	}
	
	@Column(name = "id_marca")
	public int getIdMarca() {
		return idMarca;
	}
	public void setIdMarca(int idMarca) {
		this.idMarca = idMarca;
	}
	
	@Column(name = "id_presentacion")
	public int getIdPresentacion() {
		return idPresentacion;
	}
	public void setIdPresentacion(int idPresentacion) {
		this.idPresentacion = idPresentacion;
	}
	
	@Column(name = "id_segmento")
	public int getIdSegmento() {
		return idSegmento;
	}
	public void setIdSegmento(int idSegmento) {
		this.idSegmento = idSegmento;
	}
	
	@Column(name = "s_control")
	public int getsControl() {
		return sControl;
	}
	public void setsControl(int sControl) {
		this.sControl = sControl;
	}
	
	@Column(name = "s_fecha")
	public Date getsFecha() {
		return sFecha;
	}
	public void setsFecha(Date sFecha) {
		this.sFecha = sFecha;
	}
	
	@Column(name = "s_usuario")
	public String getsUsuario() {
		return sUsuario;
	}
	public void setsUsuario(String sUsuario) {
		this.sUsuario = sUsuario;
	}
	@Column(name = "url")
	public String getUrl() {
		return url;
	}
	public void setUrl(String url) {
		this.url = url;
	}
	
	@Column(name = "id_sub_unidad")
	public int getIdSubUnidadMedida() {
		return idSubUnidadMedida;
	}
	public void setIdSubUnidadMedida(int idSubUnidadMedida) {
		this.idSubUnidadMedida = idSubUnidadMedida;
	}
	
	
}
