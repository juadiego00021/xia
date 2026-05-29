package com.mx.xia.repository;

import java.util.List;

import javax.transaction.Transactional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.mx.xia.entity.ListaPrecioEntity;

@Repository
@Transactional
public interface ListaPrecioRepository extends JpaRepository<ListaPrecioEntity, Integer>{
	
	
	@Query("FROM ListaPrecioEntity l "
			+ "JOIN LuProductoEntity p  ON l.idproducto = p.id "
			+ "where p.producDesccorta like %:description%")
	List<Object[]> getListPrecioProducts(@Param("description") String description);
	
	@Query("FROM ListaPrecioEntity l "
			+ "JOIN LuProductoEntity p  ON l.idproducto = p.id ")
	List<Object[]> getListPrecioProducts();
	
	@Query("FROM ListaPrecioEntity l "
			+ "JOIN LuProductoEntity p  ON l.idproducto = p.id "
			+ "where l.idproducto = :idproducto")
	ListaPrecioEntity getPrecioByProductId(@Param("idproducto") Integer idproducto);
}
