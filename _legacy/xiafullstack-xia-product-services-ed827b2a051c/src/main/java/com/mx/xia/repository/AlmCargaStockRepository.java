package com.mx.xia.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.mx.xia.entity.AlmCargaStock;

public interface AlmCargaStockRepository extends JpaRepository<AlmCargaStock, Integer>{
	
	
	@Query("FROM AlmCargaStock WHERE idAlm = :idAlm AND idProd = :idProd")
	AlmCargaStock getProdStock(@Param("idAlm") int idAlm, @Param("idProd") int idProd);
	
	@Query("FROM AlmCargaStock A WHERE idAlm = :idAlm order by A.id DESC")
	List<AlmCargaStock> getAlmStock(@Param("idAlm") int idCarga);
	
	@Query("FROM AlmCargaStock A WHERE idAlm = :idAlm order by A.id DESC")
	List<AlmCargaStock> getProdSales(@Param("idAlm") int idCarga);
	
	@Query("FROM AlmCargaStock WHERE idProd = :idProd")
	List<AlmCargaStock> getProdStockXId(@Param("idProd") int idProd);
}
