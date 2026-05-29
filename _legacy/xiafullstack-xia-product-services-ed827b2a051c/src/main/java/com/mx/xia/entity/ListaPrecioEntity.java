package com.mx.xia.entity;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity  
@Table(name = "lista_precios", schema="system_xia_transactional")
public class ListaPrecioEntity {
		
	private int idListaPrecio;
	private int idproducto;
	private double precioCosto;
	private double precioVta;
	private double porcentajeDescuento;
	private double importeDescuento;
	private int sControl;
	private Date sFecha;
	private String sUsuario;
	
	
	@Id
	@Column(name = "id_lista_precio")			   
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	public int getIdListaPrecio() {
		return idListaPrecio;
	}
	public void setIdListaPrecio(int idListaPrecio) {
		this.idListaPrecio = idListaPrecio;
	}
	
	@Column(name = "id_producto")
	public int getIdproducto() {
		return idproducto;
	}
	public void setIdproducto(int idproducto) {
		this.idproducto = idproducto;
	}
	
	@Column(name = "precio_costo")
	public double getPrecioCosto() {
		return precioCosto;
	}
	public void setPrecioCosto(double precioCosto) {
		this.precioCosto = precioCosto;
	}
	
	@Column(name = "precio_vta")
	public double getPrecioVta() {
		return precioVta;
	}
	public void setPrecioVta(double precioVta) {
		this.precioVta = precioVta;
	}
	
	@Column(name = "porcentaje_descuento")
	public double getPorcentajeDescuento() {
		return porcentajeDescuento;
	}
	public void setPorcentajeDescuento(double porcentajeDescuento) {
		this.porcentajeDescuento = porcentajeDescuento;
	}
	
	@Column(name = "importe_descuento")
	public double getImporteDescuento() {
		return importeDescuento;
	}
	public void setImporteDescuento(double importeDescuento) {
		this.importeDescuento = importeDescuento;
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


}
